import { Hono } from 'hono'
import { cityHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cityHandler)

export default app
