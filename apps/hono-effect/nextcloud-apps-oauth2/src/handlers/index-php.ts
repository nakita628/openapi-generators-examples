import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          state: Schema.String,
          response_type: Schema.String,
          redirect_uri: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literals(['authorization_code', 'refresh_token']).annotate({
            description: 'Token type that should be granted',
          }),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Code of the flow' }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Refresh token' }),
          ),
          client_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Client ID' }),
          ),
          client_secret: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Client secret' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
