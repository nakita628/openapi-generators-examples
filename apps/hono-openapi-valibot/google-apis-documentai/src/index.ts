import { Hono } from 'hono'
import { v1beta3Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1beta3Handler)

export default app
