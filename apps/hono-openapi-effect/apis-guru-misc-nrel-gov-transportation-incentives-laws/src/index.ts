import { Hono } from 'hono'
import { v1Handler, v1OutputFormatHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1Handler).route('/', v1OutputFormatHandler)

export default app
