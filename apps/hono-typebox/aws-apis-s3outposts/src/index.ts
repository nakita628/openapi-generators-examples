import { Hono } from 'hono'
import { s3OutpostsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', s3OutpostsHandler)

export default app
