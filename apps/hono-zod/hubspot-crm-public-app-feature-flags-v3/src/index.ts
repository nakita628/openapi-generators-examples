import { Hono } from 'hono'
import { featureFlagsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', featureFlagsHandler)

export default app
