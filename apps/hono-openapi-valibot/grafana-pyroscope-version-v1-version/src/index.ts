import { Hono } from 'hono'
import { versionV1VersionHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', versionV1VersionHandler)

export default app
