import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  oauthTokenBody: t.Object(
    {
      code: t.Optional(t.String()),
      continuous_refresh: t.Optional(
        t.String({
          description:
            '  If your app was created before **September 25, 2025**, set to `true` to generate a [continuous refresh token](/docs/getting-started/set-up-authentication-and-authorization/#exchange-the-default-refresh-token-for-a-continuous-refresh-token), which has a 60-day expiration window. We no longer support the legacy refresh token, which has a 365-day expiration window.\n\n  If your app was created on or after **September 25, 2025**, ignore this parameter. You automatically receive a continuous refresh token when you request an access token.',
        }),
      ),
      grant_type: t.UnionEnum(['authorization_code', 'refresh_token', 'client_credentials'], {
        description: 'The type of OAuth grant being requested.',
        default: undefined,
      }),
      redirect_uri: t.Optional(t.String()),
      refresh_token: t.Optional(t.String()),
      scope: t.Optional(t.String()),
    },
    { description: 'Resource create operation model.' },
  ),
  tokenRevokeBody: t.Object(
    {
      token: t.String({ example: 'pinr.eyJhbGciOiJS...', description: 'The token to revoke.' }),
      token_type_hint: t.Optional(
        t.String({
          description:
            'Optional hint about the token type. Accepted per RFC 7009 but ignored server-side; revocation proceeds based on the decoded token type.',
        }),
      ),
    },
    { description: 'Resource create operation model.' },
  ),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
