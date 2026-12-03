import { Hono } from 'hono'
import { appinstallsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', appinstallsHandler)

export default app
