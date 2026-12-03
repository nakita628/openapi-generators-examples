import { Hono } from 'hono'
import { tagsHandler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', tagsHandler).route('/', v1Handler)

export default app
