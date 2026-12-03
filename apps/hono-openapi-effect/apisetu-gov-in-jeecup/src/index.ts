import { Hono } from 'hono'
import { adcrdHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', adcrdHandler)

export default app
