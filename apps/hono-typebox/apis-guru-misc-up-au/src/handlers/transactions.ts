import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TransactionStatusEnumSchema,
  UpdateTransactionCategoryRequestSchema,
  UpdateTransactionTagsRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    tbValidator(
      'query',
      Type.Object({
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[status]': Type.Optional(TransactionStatusEnumSchema),
        'filter[since]': Type.Optional(Type.String({ format: 'date-time' })),
        'filter[until]': Type.Optional(Type.String({ format: 'date-time' })),
        'filter[category]': Type.Optional(Type.String()),
        'filter[tag]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/transactions/:transactionId/relationships/category',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator('json', UpdateTransactionCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId/relationships/tags',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator('json', UpdateTransactionTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId/relationships/tags',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator('json', UpdateTransactionTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
