import { Hono } from 'hono'
import { deploymentmanagerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', deploymentmanagerHandler)

export default app
