import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          accountId: v.string(),
          baseType: v.string(),
          categoryId: v.string(),
          categoryType: v.string(),
          container: v.string(),
          detailCategoryId: v.string(),
          fromDate: v.string(),
          highLevelCategoryId: v.string(),
          keyword: v.string(),
          skip: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          toDate: v.string(),
          top: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories', (c) => { throw new Error('Not implemented') })
  .put('/transactions/categories', sValidator('json', UpdateCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactions/categories', sValidator('json', TransactionCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/transactions/categories/rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/categories/rules',
    sValidator('query', v.partial(v.object({ action: v.string(), ruleParam: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/categories/rules/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.object({ action: v.optional(v.literal('run'), 'run') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/categories/rules/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        categoryId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/count',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.string(),
          baseType: v.string(),
          categoryId: v.string(),
          categoryType: v.string(),
          container: v.string(),
          detailCategoryId: v.string(),
          fromDate: v.string(),
          highLevelCategoryId: v.string(),
          keyword: v.string(),
          toDate: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/:transactionId',
    sValidator(
      'param',
      v.object({
        transactionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', TransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
