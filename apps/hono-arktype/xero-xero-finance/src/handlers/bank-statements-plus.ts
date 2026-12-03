import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bankStatementsPlusHandler = new Hono().get(
  '/BankStatementsPlus/statements',
  sValidator(
    'query',
    type({
      BankAccountID: 'string.uuid',
      FromDate: 'string',
      ToDate: 'string',
      'SummaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  sValidator('header', type({ 'xero-tenant-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
