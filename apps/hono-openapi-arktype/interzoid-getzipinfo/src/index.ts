import { Hono } from 'hono'
import { getzipcodeinfoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getzipcodeinfoHandler)

export default app
