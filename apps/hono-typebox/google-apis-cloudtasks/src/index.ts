import { Hono } from 'hono'
import { v2beta3Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v2beta3Handler)

export default app
