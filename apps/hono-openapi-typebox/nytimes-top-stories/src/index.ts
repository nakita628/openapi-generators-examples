import { Hono } from 'hono'
import { sectionFormatHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sectionFormatHandler)

export default app
