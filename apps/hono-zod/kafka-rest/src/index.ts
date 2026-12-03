import { Hono } from 'hono'
import { clustersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', clustersHandler)

export default app
