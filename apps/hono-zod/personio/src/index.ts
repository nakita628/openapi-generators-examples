import { Hono } from 'hono'
import { companyHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', companyHandler)

export default app
