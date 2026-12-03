import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentPolicyRequestSchema } from '../components'

export const paymentPolicyHandler = new Hono()
  .get('/payment_policy', sValidator('query', z.object({ marketplace_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/payment_policy',
    sValidator('json', PaymentPolicyRequestSchema.meta({ description: 'Payment policy request' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/get_by_policy_name',
    sValidator('query', z.object({ marketplace_id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/:payment_policy_id',
    sValidator('param', z.object({ payment_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_policy/:payment_policy_id',
    sValidator('param', z.object({ payment_policy_id: z.string() })),
    sValidator('json', PaymentPolicyRequestSchema.meta({ description: 'Payment policy request' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment_policy/:payment_policy_id',
    sValidator('param', z.object({ payment_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
