import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'zuora-track-id': Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        ),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 36, {
            expected: 'a string of 36 characters',
          }),
        ).annotate({ description: 'The Client ID of the OAuth client.\n' }),
        client_secret: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 42, {
            expected: 'a string of at most 42 characters',
          }),
        ).annotate({
          description: 'The Client Secret that was displayed when the OAuth client was created.\n',
        }),
        grant_type: Schema.Literal('client_credentials').annotate({
          description:
            'The OAuth grant type that will be used to generate the token. The value of this parameter must be `client_credentials`.\n',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
