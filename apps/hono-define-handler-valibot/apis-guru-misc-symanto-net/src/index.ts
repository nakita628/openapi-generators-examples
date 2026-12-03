import { Hono } from 'hono'
import {
  communicationHandler,
  ekmanEmotionHandler,
  emotionHandler,
  languageDetectionHandler,
  personalityHandler,
  sentimentHandler,
  topicSentimentHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', communicationHandler)
  .route('/', ekmanEmotionHandler)
  .route('/', emotionHandler)
  .route('/', languageDetectionHandler)
  .route('/', personalityHandler)
  .route('/', sentimentHandler)
  .route('/', topicSentimentHandler)

export default app
