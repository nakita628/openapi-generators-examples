import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StoredPaymentMethodRequestSchema } from '../components'

export const storedPaymentMethodsHandler = new Hono()
  .get(
    '/storedPaymentMethods',
    sValidator(
      'query',
      v.partial(v.object({ shopperReference: v.string(), merchantAccount: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storedPaymentMethods',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', StoredPaymentMethodRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storedPaymentMethods/:storedPaymentMethodId',
    sValidator('param', v.object({ storedPaymentMethodId: v.string() })),
    sValidator('query', v.object({ shopperReference: v.string(), merchantAccount: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
