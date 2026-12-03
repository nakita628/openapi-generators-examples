import { Hono } from 'hono'
import { snapshotsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', snapshotsHandler)

export default app
