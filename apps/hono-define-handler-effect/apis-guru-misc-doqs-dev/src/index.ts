import { Hono } from 'hono'
import { designerHandler, templatesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', designerHandler).route('/', templatesHandler)

export default app
