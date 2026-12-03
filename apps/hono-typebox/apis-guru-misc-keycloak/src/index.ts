import { Hono } from 'hono'
import { rootHandler, idHandler, realmHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', idHandler).route('/', realmHandler)

export default app
