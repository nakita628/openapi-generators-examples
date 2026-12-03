import { Hono } from 'hono'
import { backendHandler, s3BucketsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', backendHandler).route('/', s3BucketsHandler)

export default app
