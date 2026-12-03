import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authHandler = new Hono()
  .post(
    '/auth/indieauth',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ authHost: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/indieauth/callback',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/provider/indieauth',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          redirect_uri: Schema.String,
          code_challenge: Schema.String,
          state: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/provider/indieauth',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          redirect_uri: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          codeVerifier: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse/verify',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
