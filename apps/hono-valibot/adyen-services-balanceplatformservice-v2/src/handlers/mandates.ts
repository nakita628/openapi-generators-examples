import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MandateUpdateSchema } from '../components'

export const mandatesHandler = new Hono()
  .get(
    '/mandates',
    sValidator(
      'query',
      v.partial(
        v.object({
          balanceAccountId: v.string(),
          paymentInstrumentId: v.string(),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mandates/:mandateId', sValidator('param', v.object({ mandateId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/mandates/:mandateId',
    sValidator('param', v.object({ mandateId: v.string() })),
    sValidator('json', MandateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mandates/:mandateId/cancel',
    sValidator('param', v.object({ mandateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
