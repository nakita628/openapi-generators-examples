import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TransactionCategorizationRuleRequestSchema,
  TransactionCategoryRequestSchema,
  TransactionRequestSchema,
  UpdateCategoryRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      type({
        'accountId?': 'string',
        'baseType?': 'string',
        'categoryId?': 'string',
        'categoryType?': 'string',
        'container?': 'string',
        'detailCategoryId?': 'string',
        'fromDate?': 'string',
        'highLevelCategoryId?': 'string',
        'keyword?': 'string',
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'toDate?': 'string',
        'top?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories', (c) => { throw new Error('Not implemented') })
  .put('/transactions/categories', sValidator('json', UpdateCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/categories', sValidator('json', TransactionCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/transactions/categories/rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/categories/rules',
    sValidator('query', type({ 'action?': 'string', 'ruleParam?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/categories/rules/:ruleId',
    sValidator(
      'param',
      type({
        ruleId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', TransactionCategorizationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/categories/rules/:ruleId',
    sValidator(
      'param',
      type({
        ruleId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ action: "'run'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/categories/rules/:ruleId',
    sValidator(
      'param',
      type({
        ruleId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories/txnRules', (c) => { throw new Error('Not implemented') })
  .delete(
    '/transactions/categories/:categoryId',
    sValidator(
      'param',
      type({
        categoryId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/count',
    sValidator(
      'query',
      type({
        'accountId?': 'string',
        'baseType?': 'string',
        'categoryId?': 'string',
        'categoryType?': 'string',
        'container?': 'string',
        'detailCategoryId?': 'string',
        'fromDate?': 'string',
        'highLevelCategoryId?': 'string',
        'keyword?': 'string',
        'toDate?': 'string',
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/:transactionId',
    sValidator(
      'param',
      type({
        transactionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', TransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
