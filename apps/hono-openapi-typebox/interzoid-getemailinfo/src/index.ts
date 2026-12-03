import { Hono } from 'hono'
import { getemailinfoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getemailinfoHandler)

export default app
