import { Hono } from 'hono'
import { participantHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', participantHandler)

export default app
