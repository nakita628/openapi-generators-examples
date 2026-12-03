import { Hono } from 'hono'
import { appstoreHandler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', appstoreHandler).route('/', v1Handler)

export default app
