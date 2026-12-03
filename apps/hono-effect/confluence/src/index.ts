import { Hono } from 'hono'
import { wikiHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', wikiHandler)

export default app
