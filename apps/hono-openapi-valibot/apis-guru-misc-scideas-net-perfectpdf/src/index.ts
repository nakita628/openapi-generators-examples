import { Hono } from 'hono'
import { perfectpdfHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', perfectpdfHandler)

export default app
