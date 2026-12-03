import { Hono } from 'hono'
import { domesticVrpConsentsHandler, domesticVrpsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', domesticVrpConsentsHandler).route('/', domesticVrpsHandler)

export default app
