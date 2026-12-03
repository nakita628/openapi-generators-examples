import { Hono } from 'hono'
import { webhooksJournalHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', webhooksJournalHandler)

export default app
