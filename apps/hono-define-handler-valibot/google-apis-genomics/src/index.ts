import { Hono } from 'hono'
import { v2alpha1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v2alpha1Handler)

export default app
