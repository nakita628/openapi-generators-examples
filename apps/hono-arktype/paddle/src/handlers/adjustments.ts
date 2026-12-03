import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AdjustmentActionQuerySchema,
  AdjustmentStatusQuerySchema,
  AdjustmentCreateSchema,
  DispositionSchema,
} from '../components'

export const adjustmentsHandler = new Hono()
  .get(
    '/adjustments',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'action?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AdjustmentActionQuerySchema).array(),
        ),
        'customer_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_by?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AdjustmentStatusQuerySchema).array(),
        ),
        'subscription_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'transaction_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/adjustments', sValidator('json', AdjustmentCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/adjustments/:adjustment_id/credit-note',
    sValidator('param', type({ adjustment_id: 'string' })),
    sValidator('query', type({ 'disposition?': DispositionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
