import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PatchPaymentMethodIdSchema, PostPaymentMethodsSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/paymentMethods',
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentMethods',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostPaymentMethodsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/paymentMethods', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', z.object({ paymentMethodId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', z.object({ paymentMethodId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', z.object({ paymentMethodId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentMethods/:paymentMethodId',
    sValidator('param', z.object({ paymentMethodId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchPaymentMethodIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
