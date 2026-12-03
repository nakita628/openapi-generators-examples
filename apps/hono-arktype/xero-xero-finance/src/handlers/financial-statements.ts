import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const financialStatementsHandler = new Hono()
  .get(
    '/FinancialStatements/BalanceSheet',
    sValidator('query', type({ 'balanceDate?': 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/Cashflow',
    sValidator('query', type({ 'startDate?': 'string', 'endDate?': 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/ProfitAndLoss',
    sValidator('query', type({ 'startDate?': 'string', 'endDate?': 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/TrialBalance',
    sValidator('query', type({ 'endDate?': 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/revenue',
    sValidator(
      'query',
      type({
        'contactIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'includeManualJournals?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'startDate?': 'string',
        'endDate?': 'string',
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/expense',
    sValidator(
      'query',
      type({
        'contactIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'includeManualJournals?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'startDate?': 'string',
        'endDate?': 'string',
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
