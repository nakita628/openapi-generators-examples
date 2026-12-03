import { Hono } from 'hono'
import { vaultHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', vaultHandler)

export default app
