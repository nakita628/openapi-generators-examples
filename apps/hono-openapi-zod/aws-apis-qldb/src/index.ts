import { Hono } from 'hono'
import { journalS3ExportsHandler, ledgersHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', journalS3ExportsHandler)
  .route('/', ledgersHandler)
  .route('/', tagsHandler)

export default app
