import { Hono } from 'hono'
import { cmsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cmsHandler)

export default app
