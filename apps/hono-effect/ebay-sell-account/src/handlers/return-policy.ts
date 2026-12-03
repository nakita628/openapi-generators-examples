import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReturnPolicyRequestSchema } from '../components'

export const returnPolicyHandler = new Hono()
  .get(
    '/return_policy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/return_policy',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ReturnPolicyRequestSchema.annotate({ description: 'Return policy request' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/get_by_policy_name',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketplace_id: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/return_policy/:return_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ return_policy_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/return_policy/:return_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ return_policy_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ReturnPolicyRequestSchema.annotate({
          description: 'Container for a return policy request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/return_policy/:return_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ return_policy_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
