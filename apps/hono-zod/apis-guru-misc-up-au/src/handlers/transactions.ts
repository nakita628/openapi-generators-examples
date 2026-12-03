import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TransactionStatusEnumSchema,
  UpdateTransactionCategoryRequestSchema,
  UpdateTransactionTagsRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      z.object({
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[status]': TransactionStatusEnumSchema.exactOptional(),
        'filter[since]': z.iso.datetime({ offset: true }).exactOptional(),
        'filter[until]': z.iso.datetime({ offset: true }).exactOptional(),
        'filter[category]': z.string().exactOptional(),
        'filter[tag]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/transactions/:transactionId/relationships/category',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator('json', UpdateTransactionCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId/relationships/tags',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator('json', UpdateTransactionTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId/relationships/tags',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator('json', UpdateTransactionTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
