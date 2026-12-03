import { Hono } from 'hono'
import { skcerHandler, skmstHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', skcerHandler).route('/', skmstHandler)

export default app
