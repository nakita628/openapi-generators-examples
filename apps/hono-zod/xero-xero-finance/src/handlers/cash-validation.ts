import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cashValidationHandler = new Hono().get(
  '/CashValidation',
  sValidator(
    'query',
    z.object({
      balanceDate: z.string().exactOptional(),
      asAtSystemDate: z.string().exactOptional(),
      beginDate: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
