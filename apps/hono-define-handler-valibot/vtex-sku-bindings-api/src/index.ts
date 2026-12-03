import { Hono } from 'hono'
import { catalogHandler, skuBindingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', catalogHandler).route('/', skuBindingHandler)

export default app
