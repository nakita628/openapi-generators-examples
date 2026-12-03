import { Hono } from 'hono'
import { epfscHandler, pecerHandler, uncrdHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', epfscHandler).route('/', pecerHandler).route('/', uncrdHandler)

export default app
