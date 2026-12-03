import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SetupSchema } from '../components'

export const setupHandler = new Hono().post(
  '/Setup',
  sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
  sValidator('json', SetupSchema),
  (c) => { throw new Error('Not implemented') },
)
