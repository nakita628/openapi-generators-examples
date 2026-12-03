import { Hono } from 'hono'
import { personalizeRankingHandler, recommendationsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', personalizeRankingHandler).route('/', recommendationsHandler)

export default app
