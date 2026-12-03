import { Hono } from 'hono'
import { metastoreV1IndexServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', metastoreV1IndexServiceHandler)

export default app
