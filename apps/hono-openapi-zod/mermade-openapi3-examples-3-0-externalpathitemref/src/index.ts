import { Hono } from 'hono'
import { testHandler, test2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', testHandler).route('/', test2Handler)

export default app
