import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  postOauthAccessTokenBody: t.Union(
    [
      t.Intersect(
        [
          t.Object({
            password: t.String({ description: '' }),
            username: t.String({ description: '' }),
          }),
          t.Object(
            {
              client_id: t.String({ description: 'Id and secret provided by FDC' }),
              client_secret: t.String(),
              grant_type: t.UnionEnum(['password', 'refresh_token'], {
                description: "Indicates how you're authenticating your request",
                default: undefined,
              }),
              scope: t.Literal('oms', {
                description: 'Currently limited to Order Management System',
                default: 'oms',
              }),
            },
            { title: 'AccessTokenRequestBase.v2' },
          ),
        ],
        { title: 'AccessTokenRequestPassword.v2' },
      ),
      t.Intersect(
        [
          t.Object({
            refresh_token: t.String({
              description:
                'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            }),
          }),
          t.Unknown(),
        ],
        { title: 'AccessTokenRequestRefresh.v2' },
      ),
    ],
    { title: 'AccessTokenRequest.v2' },
  ),
  postOauthAccessTokenResponse200: t.Object(
    {
      access_token: t.Optional(t.String()),
      expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      refresh_token: t.Optional(t.String()),
      token_type: t.Optional(t.String({ default: 'Bearer' })),
    },
    { title: 'AccessTokenResponse.v2' },
  ),
  postOauthAccessTokenResponse401: t.Unknown(),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
