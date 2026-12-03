import { Hono } from 'hono'
import { suggestionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', suggestionsHandler)

export default app
