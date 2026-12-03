import { Hono } from 'hono'
import { getfullnameparsedmatchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getfullnameparsedmatchHandler)

export default app
