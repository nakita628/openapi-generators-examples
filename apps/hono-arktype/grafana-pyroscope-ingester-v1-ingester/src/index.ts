import { Hono } from 'hono'
import { ingesterV1IngesterServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ingesterV1IngesterServiceHandler)

export default app
