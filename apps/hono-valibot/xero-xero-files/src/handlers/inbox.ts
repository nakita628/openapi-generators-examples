import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inboxHandler = new Hono().get(
  '/Inbox',
  sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
