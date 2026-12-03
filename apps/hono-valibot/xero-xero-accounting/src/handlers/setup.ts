import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SetupSchema } from '../components'

export const setupHandler = new Hono().post(
  '/Setup',
  sValidator(
    'header',
    v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  ),
  sValidator('json', SetupSchema),
  (c) => { throw new Error('Not implemented') },
)
