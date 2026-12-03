import { Hono } from 'hono'
import { reisezentrenHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', reisezentrenHandler)

export default app
