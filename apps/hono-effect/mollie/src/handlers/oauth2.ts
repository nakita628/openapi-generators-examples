import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/tokens',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'content-type': Schema.optionalKey(Schema.String),
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: OauthGrantTypeSchema.annotate({
            description:
              'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
          }),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
              jsonSchemaExamples: ['auth_...'],
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
              jsonSchemaExamples: ['refresh_...'],
            }),
          ),
          redirect_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
              jsonSchemaExamples: ['https://example.com/redirect'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth2/tokens',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'content-type': Schema.optionalKey(Schema.String),
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_type_hint: OauthTokenTypeHintSchema.annotate({
            description: 'The type of token you want to revoke.',
          }),
          token: Schema.String.annotate({
            description: 'The token you want to revoke.',
            jsonSchemaExamples: ['access_...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
