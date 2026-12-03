import { Hono } from 'hono'
import { mediaBridgeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', mediaBridgeHandler)

export default app
