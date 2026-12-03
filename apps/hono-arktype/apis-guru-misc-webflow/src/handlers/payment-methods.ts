import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PatchPaymentMethodIdSchema, PostPaymentMethodsSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/paymentMethods',
    sValidator('query', type({ 'nextToken?': 'string', 'maxResults?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostPaymentMethodsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/paymentMethods', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', type({ paymentMethodId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', type({ paymentMethodId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', type({ paymentMethodId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', type({ paymentMethodId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchPaymentMethodIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
