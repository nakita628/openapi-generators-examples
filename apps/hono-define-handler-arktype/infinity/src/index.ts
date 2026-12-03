import { Hono } from 'hono'
import {
  rootHandler,
  classifyHandler,
  embeddingsHandler,
  embeddingsAudioHandler,
  embeddingsImageHandler,
  healthHandler,
  metricsHandler,
  modelsHandler,
  rerankHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', classifyHandler)
  .route('/', embeddingsHandler)
  .route('/', embeddingsAudioHandler)
  .route('/', embeddingsImageHandler)
  .route('/', healthHandler)
  .route('/', metricsHandler)
  .route('/', modelsHandler)
  .route('/', rerankHandler)

export default app
