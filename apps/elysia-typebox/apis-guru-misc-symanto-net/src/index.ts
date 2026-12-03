import { Elysia } from 'elysia'
import { communication } from './modules/communication'
import { ekmanEmotion } from './modules/ekmanEmotion'
import { emotion } from './modules/emotion'
import { languageDetection } from './modules/languageDetection'
import { personality } from './modules/personality'
import { sentiment } from './modules/sentiment'
import { topicSentiment } from './modules/topicSentiment'

export const app = new Elysia()
  .use(communication)
  .use(ekmanEmotion)
  .use(emotion)
  .use(languageDetection)
  .use(personality)
  .use(sentiment)
  .use(topicSentiment)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
