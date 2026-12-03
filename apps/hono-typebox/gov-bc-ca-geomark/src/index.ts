import { Hono } from 'hono'
import { geomarksHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', geomarksHandler)

export default app
