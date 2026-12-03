import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaymentMethodUpdateInputSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/payment-methods/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment-methods/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', PaymentMethodUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment-methods/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
