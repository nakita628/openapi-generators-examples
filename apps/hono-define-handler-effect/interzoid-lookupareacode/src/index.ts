import { Hono } from 'hono'
import { getareacodeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getareacodeHandler)

export default app
