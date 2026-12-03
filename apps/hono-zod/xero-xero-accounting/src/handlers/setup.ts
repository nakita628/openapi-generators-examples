import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SetupSchema } from '../components'

export const setupHandler = new Hono().post(
  '/Setup',
  sValidator(
    'header',
    z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  ),
  sValidator('json', SetupSchema),
  (c) => { throw new Error('Not implemented') },
)
