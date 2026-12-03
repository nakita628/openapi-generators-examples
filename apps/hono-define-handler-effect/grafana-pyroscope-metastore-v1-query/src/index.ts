import { Hono } from 'hono'
import { metastoreV1MetadataQueryServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', metastoreV1MetadataQueryServiceHandler)

export default app
