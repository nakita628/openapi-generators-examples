import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inboxHandler = new Hono().get(
  '/Inbox',
  tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
