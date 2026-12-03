import { Hono } from 'hono'
import {} from './handlers'

const app = new Hono()

export const api = app

export default app
