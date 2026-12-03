import { Hono } from 'hono'
import { ecommerceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ecommerceHandler)

export default app
