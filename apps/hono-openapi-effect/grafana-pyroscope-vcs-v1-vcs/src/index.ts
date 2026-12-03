import { Hono } from 'hono'
import { vcsV1VcsServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', vcsV1VcsServiceHandler)

export default app
