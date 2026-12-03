import { Hono } from 'hono'
import { getMailboxProvidersStatsHandler } from '../routes'

export const mailboxProvidersHandler = new Hono().get(
  '/mailbox_providers/stats',
  getMailboxProvidersStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
