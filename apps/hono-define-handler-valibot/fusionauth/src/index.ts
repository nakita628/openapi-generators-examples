import { Hono } from 'hono'
import { apiHandler, oauth2Handler, wellKnownHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', oauth2Handler).route('/', wellKnownHandler)

export default app
