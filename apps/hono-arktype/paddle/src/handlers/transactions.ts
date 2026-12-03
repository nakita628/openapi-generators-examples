import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DispositionSchema,
  CollectionModeSchema,
  TransactionIncludeQuerySchema,
  TransactionOriginQuerySchema,
  TransactionStatusQuerySchema,
  TransactionCreateSchema,
  UpdateTransactionSchema,
  TransactionPreviewCreateSchema,
  TransactionReviseSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransactionIncludeQuerySchema).array(),
        ),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'billed_at?': 'string',
        'collection_mode?': CollectionModeSchema,
        'created_at?': 'string',
        'customer_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'invoice_number?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'origin?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransactionOriginQuerySchema).array(),
        ),
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransactionStatusQuerySchema).array(),
        ),
        'subscription_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 30'),
        'updated_at?': 'string',
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions',
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransactionIncludeQuerySchema).array(),
        ),
      }),
    ),
    sValidator('json', TransactionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id',
    sValidator('param', type({ transaction_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransactionIncludeQuerySchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactions/:transaction_id',
    sValidator('param', type({ transaction_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransactionIncludeQuerySchema).array(),
        ),
      }),
    ),
    sValidator('json', UpdateTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transactions/preview', sValidator('json', TransactionPreviewCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/:transaction_id/revise',
    sValidator('param', type({ transaction_id: 'string' })),
    sValidator('json', TransactionReviseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id/invoice',
    sValidator('param', type({ transaction_id: 'string' })),
    sValidator('query', type({ 'disposition?': DispositionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
