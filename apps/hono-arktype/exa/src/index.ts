import { Hono } from 'hono'
import {
  agentHandler,
  answerHandler,
  batchesHandler,
  contentsHandler,
  findSimilarHandler,
  monitorsHandler,
  searchHandler,
  v0Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', agentHandler)
  .route('/', answerHandler)
  .route('/', batchesHandler)
  .route('/', contentsHandler)
  .route('/', findSimilarHandler)
  .route('/', monitorsHandler)
  .route('/', searchHandler)
  .route('/', v0Handler)

export default app
