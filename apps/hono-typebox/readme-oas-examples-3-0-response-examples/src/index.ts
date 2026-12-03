import { Hono } from 'hono'
import { exampleHandler, examplesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', exampleHandler).route('/', examplesHandler)

export default app
