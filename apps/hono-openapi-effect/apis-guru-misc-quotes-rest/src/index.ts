import { Hono } from 'hono'
import { qodHandler, qshowHandler, quoteHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', qodHandler).route('/', qshowHandler).route('/', quoteHandler)

export default app
