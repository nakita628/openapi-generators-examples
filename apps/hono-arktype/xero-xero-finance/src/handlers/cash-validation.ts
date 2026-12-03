import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cashValidationHandler = new Hono().get(
  '/CashValidation',
  sValidator(
    'query',
    type({ 'balanceDate?': 'string', 'asAtSystemDate?': 'string', 'beginDate?': 'string' }),
  ),
  sValidator('header', type({ 'xero-tenant-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
