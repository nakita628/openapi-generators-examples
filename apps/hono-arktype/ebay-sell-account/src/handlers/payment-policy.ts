import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaymentPolicyRequestSchema } from '../components'

export const paymentPolicyHandler = new Hono()
  .get('/payment_policy', sValidator('query', type({ marketplace_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/payment_policy',
    sValidator('json', PaymentPolicyRequestSchema.describe('Payment policy request')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/get_by_policy_name',
    sValidator('query', type({ marketplace_id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/:payment_policy_id',
    sValidator('param', type({ payment_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_policy/:payment_policy_id',
    sValidator('param', type({ payment_policy_id: 'string' })),
    sValidator('json', PaymentPolicyRequestSchema.describe('Payment policy request')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment_policy/:payment_policy_id',
    sValidator('param', type({ payment_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
