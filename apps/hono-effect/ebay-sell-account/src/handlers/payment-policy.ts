import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaymentPolicyRequestSchema } from '../components'

export const paymentPolicyHandler = new Hono()
  .get(
    '/payment_policy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_policy',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        PaymentPolicyRequestSchema.annotate({ description: 'Payment policy request' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/get_by_policy_name',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ marketplace_id: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/:payment_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_policy_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_policy/:payment_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_policy_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        PaymentPolicyRequestSchema.annotate({ description: 'Payment policy request' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment_policy/:payment_policy_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_policy_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
