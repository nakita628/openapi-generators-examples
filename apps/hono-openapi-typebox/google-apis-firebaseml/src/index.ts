import { Hono } from 'hono'
import { v1beta2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1beta2Handler)

export default app
