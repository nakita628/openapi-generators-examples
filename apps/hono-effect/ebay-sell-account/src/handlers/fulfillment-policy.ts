import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FulfillmentPolicyRequestSchema } from '../components'

export const fulfillmentPolicyHandler = new Hono()
  .get(
    '/fulfillment_policy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fulfillment_policy/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        FulfillmentPolicyRequestSchema.annotate({
          description: 'Request to create a seller account fulfillment policy.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/get_by_policy_name',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketplace_id: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fulfillmentPolicyId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fulfillmentPolicyId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        FulfillmentPolicyRequestSchema.annotate({ description: 'Fulfillment policy request' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fulfillment_policy/:fulfillmentPolicyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fulfillmentPolicyId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
