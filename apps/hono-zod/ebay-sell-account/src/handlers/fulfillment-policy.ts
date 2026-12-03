import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FulfillmentPolicyRequestSchema } from '../components'

export const fulfillmentPolicyHandler = new Hono()
  .get(
    '/fulfillment_policy',
    sValidator('query', z.object({ marketplace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fulfillment_policy/',
    sValidator(
      'json',
      FulfillmentPolicyRequestSchema.meta({
        description: 'Request to create a seller account fulfillment policy.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/get_by_policy_name',
    sValidator('query', z.object({ marketplace_id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', z.object({ fulfillmentPolicyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', z.object({ fulfillmentPolicyId: z.string() })),
    sValidator(
      'json',
      FulfillmentPolicyRequestSchema.meta({ description: 'Fulfillment policy request' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator('param', z.object({ fulfillmentPolicyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
