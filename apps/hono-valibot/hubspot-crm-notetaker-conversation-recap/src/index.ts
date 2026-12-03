import { Hono } from 'hono'
import { notetakerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', notetakerHandler)

export default app
