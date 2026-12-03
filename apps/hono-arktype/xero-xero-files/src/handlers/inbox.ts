import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inboxHandler = new Hono().get(
  '/Inbox',
  sValidator('header', type({ 'xero-tenant-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
