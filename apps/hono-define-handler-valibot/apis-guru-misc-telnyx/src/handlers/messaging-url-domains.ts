import { Hono } from 'hono'
import { getMessagingUrlDomainsHandler } from '../routes'

export const messagingUrlDomainsHandler = new Hono().get(
  '/messaging_url_domains',
  getMessagingUrlDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
