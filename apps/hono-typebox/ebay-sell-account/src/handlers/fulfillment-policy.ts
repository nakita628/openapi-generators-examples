import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FulfillmentPolicyRequestSchema } from '../components'

export const fulfillmentPolicyHandler = new Hono()
  .get(
    '/fulfillment_policy',
    tbValidator('query', Type.Object({ marketplace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fulfillment_policy/', tbValidator('json', FulfillmentPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fulfillment_policy/get_by_policy_name',
    tbValidator('query', Type.Object({ marketplace_id: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/:fulfillmentPolicyId',
    tbValidator('param', Type.Object({ fulfillmentPolicyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fulfillment_policy/:fulfillmentPolicyId',
    tbValidator('param', Type.Object({ fulfillmentPolicyId: Type.String() })),
    tbValidator('json', FulfillmentPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fulfillment_policy/:fulfillmentPolicyId',
    tbValidator('param', Type.Object({ fulfillmentPolicyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
