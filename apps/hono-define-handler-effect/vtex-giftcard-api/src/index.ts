import { Hono } from 'hono'
import { giftcardsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', giftcardsHandler)

export default app
