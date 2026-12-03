import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PatchPaymentMethodIdSchema, PostPaymentMethodsSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/paymentMethods',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostPaymentMethodsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/paymentMethods', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentMethods/:paymentMethodId',
    tbValidator('param', Type.Object({ paymentMethodId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentMethods/:paymentMethodId',
    tbValidator('param', Type.Object({ paymentMethodId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/paymentMethods/:paymentMethodId',
    tbValidator('param', Type.Object({ paymentMethodId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentMethods/:paymentMethodId',
    tbValidator('param', Type.Object({ paymentMethodId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchPaymentMethodIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
