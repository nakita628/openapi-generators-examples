import { Hono } from 'hono'
import { speakersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', speakersHandler)

export default app
