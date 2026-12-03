import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StoredPaymentMethodRequestSchema } from '../components'

export const storedPaymentMethodsHandler = new Hono()
  .get(
    '/storedPaymentMethods',
    sValidator('query', type({ 'shopperReference?': 'string', 'merchantAccount?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storedPaymentMethods',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', StoredPaymentMethodRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storedPaymentMethods/:storedPaymentMethodId',
    sValidator('param', type({ storedPaymentMethodId: 'string' })),
    sValidator('query', type({ shopperReference: 'string', merchantAccount: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
