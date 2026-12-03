import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PatchPaymentMethodIdSchema, PostPaymentMethodsSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/paymentMethods',
    sValidator('query', v.partial(v.object({ nextToken: v.string(), maxResults: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostPaymentMethodsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/paymentMethods', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', v.object({ paymentMethodId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', v.object({ paymentMethodId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', v.object({ paymentMethodId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', v.object({ paymentMethodId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchPaymentMethodIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
