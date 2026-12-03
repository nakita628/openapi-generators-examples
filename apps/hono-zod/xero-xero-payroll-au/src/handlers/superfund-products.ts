import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const superfundProductsHandler = new Hono().get(
  '/SuperfundProducts',
  sValidator(
    'query',
    z.object({ ABN: z.string().exactOptional(), USI: z.string().exactOptional() }),
  ),
  sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
