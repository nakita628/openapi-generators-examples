import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const subscriptionHandler = new Hono()
  .get(
    '/subscription/status/get',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_group_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{subscription_group_id}}'] }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{external_identifier}}'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+11112223333'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription/user/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{external_id}}'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          phone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+11112223333'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
