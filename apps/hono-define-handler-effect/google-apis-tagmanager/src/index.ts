import { Hono } from 'hono'
import { tagmanagerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', tagmanagerHandler)

export default app
