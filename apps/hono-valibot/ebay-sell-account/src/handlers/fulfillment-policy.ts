import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FulfillmentPolicyRequestSchema } from '../components'

export const fulfillmentPolicyHandler = new Hono()
  .get(
    '/fulfillment_policy',
    sValidator('query', v.object({ marketplace_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fulfillment_policy/',
    sValidator(
      'json',
      v.pipe(
        FulfillmentPolicyRequestSchema,
        v.description('Request to create a seller account fulfillment policy.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/get_by_policy_name',
    sValidator('query', v.object({ marketplace_id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', v.object({ fulfillmentPolicyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', v.object({ fulfillmentPolicyId: v.string() })),
    sValidator(
      'json',
      v.pipe(FulfillmentPolicyRequestSchema, v.description('Fulfillment policy request')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', v.object({ fulfillmentPolicyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
