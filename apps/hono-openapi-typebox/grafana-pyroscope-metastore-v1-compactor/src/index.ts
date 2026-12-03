import { Hono } from 'hono'
import { metastoreV1CompactionServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', metastoreV1CompactionServiceHandler)

export default app
