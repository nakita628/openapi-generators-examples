import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MandateUpdateSchema } from '../components'

export const mandatesHandler = new Hono()
  .get(
    '/mandates',
    sValidator(
      'query',
      z.object({
        balanceAccountId: z.string().exactOptional(),
        paymentInstrumentId: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mandates/:mandateId', sValidator('param', z.object({ mandateId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/mandates/:mandateId',
    sValidator('param', z.object({ mandateId: z.string() })),
    sValidator('json', MandateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mandates/:mandateId/cancel',
    sValidator('param', z.object({ mandateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
