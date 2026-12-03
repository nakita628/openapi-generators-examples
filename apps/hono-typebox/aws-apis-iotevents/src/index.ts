import { Hono } from 'hono'
import {
  alarmModelsHandler,
  analysisHandler,
  detectorModelsHandler,
  inputRoutingsHandler,
  inputsHandler,
  loggingHandler,
  tagsResourceArnHandler,
  tagsResourceArnTagKeysHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', alarmModelsHandler)
  .route('/', analysisHandler)
  .route('/', detectorModelsHandler)
  .route('/', inputRoutingsHandler)
  .route('/', inputsHandler)
  .route('/', loggingHandler)
  .route('/', tagsResourceArnHandler)
  .route('/', tagsResourceArnTagKeysHandler)

export default app
