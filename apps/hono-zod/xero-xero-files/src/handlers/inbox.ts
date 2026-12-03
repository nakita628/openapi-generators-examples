import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inboxHandler = new Hono().get(
  '/Inbox',
  sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
