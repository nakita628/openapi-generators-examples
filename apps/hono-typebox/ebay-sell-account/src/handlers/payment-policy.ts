import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaymentPolicyRequestSchema } from '../components'

export const paymentPolicyHandler = new Hono()
  .get(
    '/payment_policy',
    tbValidator('query', Type.Object({ marketplace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payment_policy', tbValidator('json', PaymentPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payment_policy/get_by_policy_name',
    tbValidator('query', Type.Object({ marketplace_id: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/:payment_policy_id',
    tbValidator('param', Type.Object({ payment_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_policy/:payment_policy_id',
    tbValidator('param', Type.Object({ payment_policy_id: Type.String() })),
    tbValidator('json', PaymentPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment_policy/:payment_policy_id',
    tbValidator('param', Type.Object({ payment_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
