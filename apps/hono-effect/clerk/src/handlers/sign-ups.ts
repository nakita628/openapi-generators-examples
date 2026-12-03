import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const signUpsHandler = new Hono()
  .get(
    '/sign_ups/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sign_ups/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
            }),
          ),
          custom_action: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'If true, the sign-up will be marked as a custom action.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
