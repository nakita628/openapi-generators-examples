import { Hono } from 'hono'
import { adhocprofilesV1AdHocProfileServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', adhocprofilesV1AdHocProfileServiceHandler)

export default app
