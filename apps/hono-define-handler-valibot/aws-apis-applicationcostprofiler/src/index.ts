import { Hono } from 'hono'
import { importApplicationUsageHandler, reportDefinitionHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', importApplicationUsageHandler).route('/', reportDefinitionHandler)

export default app
