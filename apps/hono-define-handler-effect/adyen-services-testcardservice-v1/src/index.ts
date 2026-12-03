import { Hono } from 'hono'
import { createTestCardRangesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', createTestCardRangesHandler)

export default app
