import { Hono } from 'hono'
import { ethHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ethHandler)

export default app
