import { Hono } from 'hono'
import { entitiesHandler, errorCodesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', entitiesHandler).route('/', errorCodesHandler)

export default app
