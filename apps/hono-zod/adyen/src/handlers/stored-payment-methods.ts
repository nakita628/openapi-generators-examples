import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StoredPaymentMethodRequestSchema } from '../components'

export const storedPaymentMethodsHandler = new Hono()
  .get(
    '/storedPaymentMethods',
    sValidator(
      'query',
      z.object({
        shopperReference: z.string().exactOptional(),
        merchantAccount: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storedPaymentMethods',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', StoredPaymentMethodRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storedPaymentMethods/:storedPaymentMethodId',
    sValidator('param', z.object({ storedPaymentMethodId: z.string() })),
    sValidator('query', z.object({ shopperReference: z.string(), merchantAccount: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
