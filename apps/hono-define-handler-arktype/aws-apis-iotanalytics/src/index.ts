import { Hono } from 'hono'
import {
  channelsHandler,
  datasetsHandler,
  datastoresHandler,
  loggingHandler,
  messagesHandler,
  pipelineactivitiesHandler,
  pipelinesHandler,
  tagsResourceArnHandler,
  tagsResourceArnTagKeysHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', channelsHandler)
  .route('/', datasetsHandler)
  .route('/', datastoresHandler)
  .route('/', loggingHandler)
  .route('/', messagesHandler)
  .route('/', pipelineactivitiesHandler)
  .route('/', pipelinesHandler)
  .route('/', tagsResourceArnHandler)
  .route('/', tagsResourceArnTagKeysHandler)

export default app
