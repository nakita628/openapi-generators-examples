import { Hono } from 'hono'
import { giftcardprovidersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', giftcardprovidersHandler)

export default app
