import { Hono } from 'hono'
import { v2beta1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v2beta1Handler)

export default app
