import { Hono } from 'hono'
import {
  botsHandler,
  builtinsHandler,
  exportsHandler,
  importsHandler,
  intentsHandler,
  migrationsHandler,
  slottypesHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', botsHandler)
  .route('/', builtinsHandler)
  .route('/', exportsHandler)
  .route('/', importsHandler)
  .route('/', intentsHandler)
  .route('/', migrationsHandler)
  .route('/', slottypesHandler)
  .route('/', tagsHandler)

export default app
