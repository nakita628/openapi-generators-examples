import { Hono } from 'hono'
import { checkCodeHandler, sendCodeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', checkCodeHandler).route('/', sendCodeHandler)

export default app
