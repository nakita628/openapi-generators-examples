import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/creditcontrol/accounts',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        creditLimit: 'string',
        description: 'string',
        document: 'string',
        documentType: 'string',
        email: 'string',
        tolerance: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:accountId',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        'creditLimit?': type('number.integer').describe(
          "If the user don't set a credit limit, the system will define 100 for default",
        ),
        'document?': 'string',
        email: 'string',
        id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ description: 'string', email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({ 'document?': 'string', 'documentType?': 'string', 'email?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/creditlimit',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ value: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/holders',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ claims: type({ email: 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/holders/:holderId',
    sValidator('param', type({ creditAccountId: 'string', holderId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator('param', type({ creditAccountId: 'string', invoiceId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator('param', type({ creditAccountId: 'string', invoiceId: 'string' })),
    sValidator('query', type({ 'friendlyId?': 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        observation: 'string',
        paymentLink: 'string',
        status: type('string').describe(
          "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator('param', type({ creditAccountId: 'string', invoiceId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/payments',
    sValidator('param', type({ creditAccountId: 'string', invoiceId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/postponement',
    sValidator('param', type({ creditAccountId: 'string', invoiceId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ dueDays: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/statements',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/statements/:statementId',
    sValidator('param', type({ creditAccountId: 'string', statementId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/tolerance',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ value: 'number' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transaction',
    sValidator('param', type({ creditAccountId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        expirationDate: type('string').describe(
          'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        ),
        installments: 'string',
        settle: 'boolean',
        value: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    sValidator('param', type({ creditAccountId: 'string', transactionId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        expirationDate: type('string').describe(
          'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
        ),
        installments: 'string',
        settle: 'boolean',
        value: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    sValidator('param', type({ creditAccountId: 'string', transactionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/refunds',
    sValidator('param', type({ creditAccountId: 'string', transactionId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/settlement',
    sValidator('param', type({ creditAccountId: 'string', transactionId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', type({ value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/invoices',
    sValidator(
      'query',
      type({
        'from?': 'string',
        'to?': 'string',
        'createdDateFrom?': 'string',
        'createdDateTo?': 'string',
        'value?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'status?': 'string',
        'friendlyId?': 'string',
        'creditAccountId?': 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/storeconfig',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/storeconfig',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        automaticCheckingAccountCreationEnabled: 'boolean',
        dailyInterestRate: 'string',
        defaultCreditValue: 'string',
        invoicePostponementLimit: 'string',
        maxPostponementDays: 'string',
        maxPreAuthorizationGrowthRate: 'string',
        myCreditsEnabled: 'boolean',
        'notificationsSettings?': type({
          'daysAfter?': type(type({ days: 'number.integer', timeOfDay: 'string' })).array(),
          'daysPrior?': type(type({ days: 'number.integer', timeOfDay: 'string' })).array(),
        }),
        postponementEnabled: 'boolean',
        taxRate: 'string',
        toleranceEnabled: 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
