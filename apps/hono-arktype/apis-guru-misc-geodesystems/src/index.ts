import { Hono } from 'hono'
import { repositoryHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', repositoryHandler)

export default app
