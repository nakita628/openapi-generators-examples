import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CustomPolicyCreateRequestSchema, CustomPolicyRequestSchema } from '../components'

export const customPolicyHandler = new Hono()
  .get(
    '/custom_policy/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ policy_types: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_policy/',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CustomPolicyCreateRequestSchema.annotate({
          description: 'Request to create a new Custom Policy.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_policy/:custom_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_policy_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_policy/:custom_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ custom_policy_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CustomPolicyRequestSchema.annotate({
          description: 'Request to update a current custom policy.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
