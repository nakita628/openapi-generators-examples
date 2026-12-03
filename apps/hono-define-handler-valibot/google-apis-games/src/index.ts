import { Hono } from 'hono'
import { gamesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', gamesHandler)

export default app
