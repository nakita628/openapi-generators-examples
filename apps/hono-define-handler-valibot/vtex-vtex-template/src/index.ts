import { Hono } from 'hono'
import { petsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', petsHandler)

export default app
