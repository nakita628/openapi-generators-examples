import { Hono } from 'hono'
import { appWebhooksHandler, webhooksJournalHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', appWebhooksHandler).route('/', webhooksJournalHandler)

export default app
