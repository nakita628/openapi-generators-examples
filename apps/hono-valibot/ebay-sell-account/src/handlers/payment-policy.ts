import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaymentPolicyRequestSchema } from '../components'

export const paymentPolicyHandler = new Hono()
  .get('/payment_policy', sValidator('query', v.object({ marketplace_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/payment_policy',
    sValidator('json', v.pipe(PaymentPolicyRequestSchema, v.description('Payment policy request'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/get_by_policy_name',
    sValidator('query', v.object({ marketplace_id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/:payment_policy_id',
    sValidator('param', v.object({ payment_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_policy/:payment_policy_id',
    sValidator('param', v.object({ payment_policy_id: v.string() })),
    sValidator('json', v.pipe(PaymentPolicyRequestSchema, v.description('Payment policy request'))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment_policy/:payment_policy_id',
    sValidator('param', v.object({ payment_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
