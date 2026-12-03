import { Hono } from 'hono'
import { realtimeContactAnalysisHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', realtimeContactAnalysisHandler)

export default app
