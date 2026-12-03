import { Hono } from 'hono'
import { getfullnamematchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getfullnamematchHandler)

export default app
