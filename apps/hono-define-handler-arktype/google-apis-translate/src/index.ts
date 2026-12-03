import { Hono } from 'hono'
import { v3beta1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v3beta1Handler)

export default app
