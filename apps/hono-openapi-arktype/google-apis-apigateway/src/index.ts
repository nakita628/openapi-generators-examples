import { Hono } from 'hono'
import { v1alpha2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1alpha2Handler)

export default app
