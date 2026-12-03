import { Hono } from 'hono'
import { anythingHandler, multipleResponsesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', anythingHandler).route('/', multipleResponsesHandler)

export default app
