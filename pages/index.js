import React, { useState } from 'react';
import Head from 'next/head';

export default function Home() {
    const [novelText, setNovelText] = useState("");
    const [summary, setSummary] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSummary(null);

        if (novelText.trim() === "") {
            setError("요약할 소설 텍스트를 입력해주세요.");
            return;
        }

        setIsLoading(true);

        try {
            // API Route 호출 (클라이언트에서 API 키 노출 없이 백엔드 처리)
            const response = await fetch('/api/summarize', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ novelText }),
            });

            const data = await response.json();

            if (response.ok) {
                setSummary(data.summary);
            } else {
                // API Route에서 에러 메시지를 받아 표시
                setError(data.error || "알 수 없는 요약 오류가 발생했습니다.");
            }
        } catch (err) {
            console.error("Fetch error:", err);
            setError("네트워크 연결 또는 서버 응답에 문제가 있습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container">
            <Head>
                <title>소설 요약 도우미 | Gemini AI (Next.js)</title>
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <main>
                <h1>📚 소설 회차 요약 도우미</h1>
                <p>Gemini AI를 사용하여 소설 텍스트를 정해진 양식대로 요약합니다.</p>

                {error && (
                    <div className="error-message">
                        <strong>오류 발생!</strong> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <textarea
                        value={novelText}
                        onChange={(e) => setNovelText(e.target.value)}
                        placeholder="여기에 소설 텍스트(한 회차 분량)를 입력하세요..."
                        required
                        disabled={isLoading}
                    />
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? '요약 중...' : 'AI로 요약하기 🚀'}
                    </button>
                </form>

                {summary && (
                    <div className="result-box">
                        <h2>✨ 요약 결과</h2>
                        <div className="summary-content">
                            {/* Gemini가 Markdown 표 형식으로 반환하므로 <pre> 태그로 텍스트 형식을 유지합니다. */}
                            <pre>{summary}</pre>
                        </div>
                        <p className="note"><strong>참고:</strong> 결과는 정해진 양식에 따른 Markdown 표 형태입니다.</p>
                    </div>
                )}
            </main>

            <style jsx global>{/* Tailwind CSS를 사용할 경우, 이 부분은 제거하고 일반 CSS를 사용하거나 
                                   PostCSS 설정을 통해 Tailwind를 적용해야 합니다. 
                                   Vercel 배포를 위해 임시로 스타일을 포함합니다. */}</style>
            <style jsx global>{`
                html, body {
                    padding: 0;
                    margin: 0;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                    background-color: #f4f7f6;
                    color: #333;
                }
                * { box-sizing: border-box; }
                .container { max-width: 1000px; margin: 40px auto; padding: 0 20px; }
                main { background-color: #fff; padding: 30px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); }
                h1 { color: #1a73e8; text-align: center; margin-bottom: 20px; font-weight: 600; }
                p { text-align: center; margin-bottom: 30px; color: #5f6368; }
                form { display: flex; flex-direction: column; gap: 20px; }
                textarea { width: 100%; padding: 15px; border: 1px solid #ccc; border-radius: 8px; font-size: 16px; min-height: 300px; resize: vertical; }
                textarea:focus { border-color: #1a73e8; outline: none; }
                button { padding: 12px 20px; background-color: #1a73e8; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 18px; font-weight: 500; transition: background-color 0.3s; }
                button:hover:not(:disabled) { background-color: #155cb8; }
                button:disabled { background-color: #a0c3ff; cursor: not-allowed; }
                .result-box { margin-top: 40px; padding: 25px; border-top: 3px solid #1a73e8; background-color: #e8f0fe; border-radius: 8px; }
                h2 { color: #1a73e8; margin-top: 0; border-bottom: 1px solid #1a73e8; padding-bottom: 10px; margin-bottom: 20px; font-weight: 500; text-align: left; }
                .error-message { color: #d93025; background-color: #fce8e6; padding: 15px; border-radius: 8px; border: 1px solid #d93025; margin-bottom: 20px; font-weight: 500; }
                .summary-content pre { white-space: pre-wrap; word-wrap: break-word; background-color: #fff; padding: 15px; border-radius: 6px; border: 1px solid #ddd; overflow-x: auto; }
                .note { text-align: left; font-size: 0.9em; color: #707070; margin-top: 15px; }
            `}</style>
        </div>
    );
}
