import { Hono } from 'hono'
import { micerHandler, pvcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', micerHandler).route('/', pvcerHandler)

export default app
