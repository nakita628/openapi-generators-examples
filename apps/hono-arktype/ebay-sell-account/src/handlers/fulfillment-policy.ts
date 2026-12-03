import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FulfillmentPolicyRequestSchema } from '../components'

export const fulfillmentPolicyHandler = new Hono()
  .get('/fulfillment_policy', sValidator('query', type({ marketplace_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/fulfillment_policy/',
    sValidator(
      'json',
      FulfillmentPolicyRequestSchema.describe(
        'Request to create a seller account fulfillment policy.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/get_by_policy_name',
    sValidator('query', type({ marketplace_id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', type({ fulfillmentPolicyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', type({ fulfillmentPolicyId: 'string' })),
    sValidator('json', FulfillmentPolicyRequestSchema.describe('Fulfillment policy request')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', type({ fulfillmentPolicyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
