import { Hono } from 'hono'
import { runsHandler, serviceInfoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', runsHandler).route('/', serviceInfoHandler)

export default app
