import { Hono } from 'hono'
import { getweatherzipcodeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getweatherzipcodeHandler)

export default app
