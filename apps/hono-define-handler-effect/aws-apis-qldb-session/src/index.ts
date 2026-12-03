import { Hono } from 'hono'
import { xAmzTargetQldbSessionSendCommandHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', xAmzTargetQldbSessionSendCommandHandler)

export default app
