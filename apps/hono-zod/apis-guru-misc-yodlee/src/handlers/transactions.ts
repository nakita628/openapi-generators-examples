import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        accountId: z.string().exactOptional(),
        baseType: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        categoryType: z.string().exactOptional(),
        container: z.string().exactOptional(),
        detailCategoryId: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        highLevelCategoryId: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        toDate: z.string().exactOptional(),
        top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.string().exactOptional(),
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
    sValidator(
      'query',
      z.object({ action: z.string().exactOptional(), ruleParam: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/categories/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TransactionCategorizationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/categories/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ action: z.literal('run').default('run') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/categories/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories/txnRules', (c) => { throw new Error('Not implemented') })
  .delete(
    '/transactions/categories/:categoryId',
    sValidator('param', z.object({ categoryId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/count',
    sValidator(
      'query',
      z.object({
        accountId: z.string().exactOptional(),
        baseType: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        categoryType: z.string().exactOptional(),
        container: z.string().exactOptional(),
        detailCategoryId: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        highLevelCategoryId: z.string().exactOptional(),
        keyword: z.string().exactOptional(),
        toDate: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/:transactionId',
    sValidator('param', z.object({ transactionId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', TransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
