import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const authHandler = new Hono()
  .post(
    '/auth/poll',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/start',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's email address" }),
          ),
          email_confirmation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to email the user a confirmation link' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/validate', (c) => { throw new Error('Not implemented') })
