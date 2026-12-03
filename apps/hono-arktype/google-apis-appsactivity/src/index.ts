import { Hono } from 'hono'
import { activitiesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', activitiesHandler)

export default app
