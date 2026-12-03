import { Hono } from 'hono'
import { accountVerificationHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', accountVerificationHandler)

export default app
