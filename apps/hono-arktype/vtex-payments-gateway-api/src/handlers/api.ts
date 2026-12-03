import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  _1CreateanewtransactionRequestSchema,
  _2SendPaymentsPublicRequestSchema,
  _2SendPaymentsWithSavedCreditCardRequestSchema,
  _4DoauthorizationRequestSchema,
  CancelthetransactionRequestSchema,
  InsertAffiliationRequestSchema,
  InsertRuleRequestSchema,
  RefundthetransactionRequestSchema,
  RuleByIdRequestSchema,
  SettlethetransactionRequestSchema,
  UpdateAffiliationRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/pub/transactions/:transactionId/payments',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator('query', type({ orderId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', type(_2SendPaymentsPublicRequestSchema).array().describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations',
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/affiliations',
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    sValidator('json', InsertAffiliationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations/:affiliationId',
    sValidator('param', type({ affiliationId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/affiliations/:affiliationId',
    sValidator('param', type({ affiliationId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', UpdateAffiliationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/installments',
    sValidator(
      'query',
      type({
        'request.value': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'request.salesChannel?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'request.paymentDetails[0].id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'request.paymentDetails[0].value?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'request.paymentDetails[0].bin?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/merchants/payment-systems',
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules',
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/rules',
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', InsertRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules/:ruleId',
    sValidator('param', type({ ruleId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/rules/:ruleId',
    sValidator('param', type({ ruleId: 'string' })),
    sValidator(
      'header',
      type({
        accept: 'string',
        'content-type': 'string',
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
      }),
    ),
    sValidator('json', RuleByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pvt/rules/:ruleId',
    sValidator('param', type({ ruleId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions',
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', _1CreateanewtransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/additional-data',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Type of data that will be added to the transaction.'),
        'value?': type('string').describe('Data to be added to the transaction.'),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/authorization-request',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', _4DoauthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/cancellation-request',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', CancelthetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/payments',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', type(_2SendPaymentsWithSavedCreditCardRequestSchema).array().describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/payments/:paymentId',
    sValidator('param', type({ transactionId: 'string', paymentId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/refunding-request',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', RefundthetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/settlement-request',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        accept: 'string',
        'content-type': 'string',
      }),
    ),
    sValidator('json', SettlethetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/settlements',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-provider-api-appkey': 'string',
        'x-provider-api-apptoken': 'string',
        'content-type': 'string',
        accept: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
