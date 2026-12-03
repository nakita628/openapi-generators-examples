import { Hono } from 'hono'
import { reportsHandler, userprofilesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', reportsHandler).route('/', userprofilesHandler)

export default app
