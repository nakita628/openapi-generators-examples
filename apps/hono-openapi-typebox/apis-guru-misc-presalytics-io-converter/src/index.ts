import { Hono } from 'hono'
import { svgconvertHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', svgconvertHandler)

export default app
