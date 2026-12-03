import { Hono } from 'hono'
import { licerHandler, prcptHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', licerHandler).route('/', prcptHandler)

export default app
