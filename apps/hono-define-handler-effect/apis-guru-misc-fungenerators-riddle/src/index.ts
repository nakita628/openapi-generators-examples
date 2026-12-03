import { Hono } from 'hono'
import { riddleHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', riddleHandler)

export default app
