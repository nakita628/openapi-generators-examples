import { Hono } from 'hono'
import { almawsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', almawsHandler)

export default app
