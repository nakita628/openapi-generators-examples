import { Hono } from 'hono'
import { egm2008Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', egm2008Handler)

export default app
