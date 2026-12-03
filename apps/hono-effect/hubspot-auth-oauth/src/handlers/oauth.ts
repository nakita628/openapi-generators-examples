import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .post(
    '/oauth/2026-09/token',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assertion: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          client_assertion: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          client_assertion_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          code_verifier: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          grant_type: Schema.optionalKey(
            Schema.Literals([
              'authorization_code',
              'client_credentials',
              'refresh_token',
              'urn:ietf:params:oauth:grant-type:jwt-bearer',
            ]).annotate({ jsonSchemaExamples: [null] }),
          ),
          redirect_uri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          refresh_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/introspect',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          token_type_hint: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/2026-09/token/revoke',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          client_secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          token_type_hint: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
