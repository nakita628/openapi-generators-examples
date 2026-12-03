import { Hono } from 'hono'
import { oauth2Handler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', oauth2Handler).route('/', v1Handler)

export default app
