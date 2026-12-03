import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MandateUpdateSchema } from '../components'

export const mandatesHandler = new Hono()
  .get(
    '/mandates',
    sValidator(
      'query',
      type({
        'balanceAccountId?': 'string',
        'paymentInstrumentId?': 'string',
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mandates/:mandateId', sValidator('param', type({ mandateId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/mandates/:mandateId',
    sValidator('param', type({ mandateId: 'string' })),
    sValidator('json', MandateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mandates/:mandateId/cancel',
    sValidator('param', type({ mandateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
