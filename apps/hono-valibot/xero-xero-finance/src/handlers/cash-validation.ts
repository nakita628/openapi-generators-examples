import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cashValidationHandler = new Hono().get(
  '/CashValidation',
  sValidator(
    'query',
    v.partial(
      v.object({ balanceDate: v.string(), asAtSystemDate: v.string(), beginDate: v.string() }),
    ),
  ),
  sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
