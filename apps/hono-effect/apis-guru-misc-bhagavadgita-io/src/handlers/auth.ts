import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.String.annotate({
          description: "Your app's client_id. Get from API dashboard.",
        }),
        client_secret: Schema.String.annotate({
          description: "Your app's client_secret. Get from API dashboard.",
        }),
        grant_type: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('client_credentials')),
        ).annotate({ description: 'Grant Type.' }),
        scope: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('verse chapter')),
        ).annotate({ description: 'The resources that you would like to access.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
