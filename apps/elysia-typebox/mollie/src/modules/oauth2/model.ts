import { t, type UnwrapSchema } from 'elysia'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../../components/schemas'

export const Oauth2Model = {
  oauthGenerateTokensHeaders: t.Object({
    authorization: t.String(),
    'content-type': t.Optional(t.String()),
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
  }),
  oauthGenerateTokensBody: t.Object({
    grant_type: OauthGrantTypeSchema,
    code: t.Optional(
      t.String({
        example: 'auth_...',
        description:
          'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        example: 'refresh_...',
        description:
          'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
      }),
    ),
    redirect_uri: t.Optional(
      t.String({
        example: 'https://example.com/redirect',
        description:
          'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
      }),
    ),
  }),
  oauthGenerateTokensResponse200: t.Object({
    access_token: t.Optional(
      t.String({
        example: 'access_...',
        description:
          "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        example: 'refresh_...',
        description:
          'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
      }),
    ),
    expires_in: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3600,
        description:
          'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
      }),
    ),
    token_type: t.Optional(
      t.String({
        example: 'bearer',
        description:
          'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
      }),
    ),
    scope: t.Optional(
      t.String({
        example: 'payments.read',
        description:
          'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
      }),
    ),
  }),
  oauthRevokeTokensHeaders: t.Object({
    authorization: t.String(),
    'content-type': t.Optional(t.String()),
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
  }),
  oauthRevokeTokensBody: t.Object({
    token_type_hint: OauthTokenTypeHintSchema,
    token: t.String({ example: 'access_...', description: 'The token you want to revoke.' }),
  }),
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
