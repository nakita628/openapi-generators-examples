import { Hono } from 'hono'
import { greengrassHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', greengrassHandler).route('/', tagsHandler)

export default app
