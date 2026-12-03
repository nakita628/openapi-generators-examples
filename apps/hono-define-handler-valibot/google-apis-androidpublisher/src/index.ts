import { Hono } from 'hono'
import { androidpublisherHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', androidpublisherHandler)

export default app
