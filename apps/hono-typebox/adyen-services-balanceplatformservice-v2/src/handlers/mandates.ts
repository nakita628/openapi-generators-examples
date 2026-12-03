import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MandateUpdateSchema } from '../components'

export const mandatesHandler = new Hono()
  .get(
    '/mandates',
    tbValidator(
      'query',
      Type.Object({
        balanceAccountId: Type.Optional(Type.String()),
        paymentInstrumentId: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mandates/:mandateId',
    tbValidator('param', Type.Object({ mandateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/mandates/:mandateId',
    tbValidator('param', Type.Object({ mandateId: Type.String() })),
    tbValidator('json', MandateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mandates/:mandateId/cancel',
    tbValidator('param', Type.Object({ mandateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
