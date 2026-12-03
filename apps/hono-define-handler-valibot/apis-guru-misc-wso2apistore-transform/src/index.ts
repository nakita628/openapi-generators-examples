import { Hono } from 'hono'
import { jsontoxmlHandler, xmltojsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', jsontoxmlHandler).route('/', xmltojsonHandler)

export default app
