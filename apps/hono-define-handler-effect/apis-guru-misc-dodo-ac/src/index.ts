import { Hono } from 'hono'
import { nhHandler, villagersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', nhHandler).route('/', villagersHandler)

export default app
