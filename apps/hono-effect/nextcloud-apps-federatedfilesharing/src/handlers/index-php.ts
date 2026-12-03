import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        shareWith: Schema.String.annotate({ description: 'Username to share with' }),
        token: Schema.String.annotate({ description: 'Token of the share' }),
        password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
          description: 'Password of the share',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
