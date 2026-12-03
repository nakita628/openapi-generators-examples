import { Hono } from 'hono'
import { bng2latlongHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', bng2latlongHandler)

export default app
