import { Hono } from 'hono'
import { youtubeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', youtubeHandler)

export default app
