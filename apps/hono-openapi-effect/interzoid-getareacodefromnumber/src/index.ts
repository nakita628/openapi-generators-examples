import { Hono } from 'hono'
import { getareacodefromnumberHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getareacodefromnumberHandler)

export default app
