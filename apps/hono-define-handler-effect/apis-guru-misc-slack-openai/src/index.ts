import { Hono } from 'hono'
import { aiAlphaSearchMessagesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', aiAlphaSearchMessagesHandler)

export default app
