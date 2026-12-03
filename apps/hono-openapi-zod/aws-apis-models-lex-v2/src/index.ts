import { Hono } from 'hono'
import {
  botsHandler,
  builtinsHandler,
  createuploadurlHandler,
  exportsHandler,
  importsHandler,
  policyHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', botsHandler)
  .route('/', builtinsHandler)
  .route('/', createuploadurlHandler)
  .route('/', exportsHandler)
  .route('/', importsHandler)
  .route('/', policyHandler)
  .route('/', tagsHandler)

export default app
