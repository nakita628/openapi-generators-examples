import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StoredPaymentMethodRequestSchema } from '../components'

export const storedPaymentMethodsHandler = new Hono()
  .get(
    '/storedPaymentMethods',
    tbValidator(
      'query',
      Type.Object({
        shopperReference: Type.Optional(Type.String()),
        merchantAccount: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storedPaymentMethods',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', StoredPaymentMethodRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storedPaymentMethods/:storedPaymentMethodId',
    tbValidator('param', Type.Object({ storedPaymentMethodId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ shopperReference: Type.String(), merchantAccount: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
