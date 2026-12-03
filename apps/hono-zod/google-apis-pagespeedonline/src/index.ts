import { Hono } from 'hono'
import { pagespeedonlineHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pagespeedonlineHandler)

export default app
