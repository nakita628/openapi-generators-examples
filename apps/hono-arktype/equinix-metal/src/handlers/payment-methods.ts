import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaymentMethodUpdateInputSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/payment-methods/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment-methods/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('json', PaymentMethodUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/payment-methods/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
