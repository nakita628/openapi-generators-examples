import { Hono } from 'hono'
import { referenceDataHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', referenceDataHandler)

export default app
