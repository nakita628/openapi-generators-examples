import { Hono } from 'hono'
import { drvlcHandler, rvcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', drvlcHandler).route('/', rvcerHandler)

export default app
