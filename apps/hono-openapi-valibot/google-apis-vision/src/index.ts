import { Hono } from 'hono'
import { v1p1beta1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1p1beta1Handler)

export default app
