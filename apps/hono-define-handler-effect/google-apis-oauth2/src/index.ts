import { Hono } from 'hono'
import { oauth2Handler, userinfoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', oauth2Handler).route('/', userinfoHandler)

export default app
