import { Hono } from 'hono'
import { publicHandler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', publicHandler).route('/', v1Handler)

export default app
