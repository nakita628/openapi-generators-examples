import { Hono } from 'hono'
import { iticrHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', iticrHandler)

export default app
