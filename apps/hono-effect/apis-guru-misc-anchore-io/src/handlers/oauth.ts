import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('anonymous')),
        ).annotate({ description: 'The type of client used for the OAuth token' }),
        grant_type: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('password')),
        ).annotate({ description: 'OAuth Grant type for token' }),
        password: Schema.optionalKey(
          Schema.String.annotate({ description: 'Password for corresponding user' }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({ description: 'User to assign OAuth token to' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
