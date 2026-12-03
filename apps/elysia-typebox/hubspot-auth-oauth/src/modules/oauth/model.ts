import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  postOauth202609TokenOauthV3TokenBody: t.Object(
    {
      assertion: t.Optional(t.String({ example: null })),
      client_assertion: t.Optional(t.String({ example: null })),
      client_assertion_type: t.Optional(t.String({ example: null })),
      client_id: t.Optional(t.String({ example: null })),
      client_secret: t.Optional(t.String({ example: null })),
      code: t.Optional(t.String({ example: null })),
      code_verifier: t.Optional(t.String({ example: null })),
      grant_type: t.Optional(
        t.UnionEnum(
          [
            'authorization_code',
            'client_credentials',
            'refresh_token',
            'urn:ietf:params:oauth:grant-type:jwt-bearer',
          ],
          { example: null, default: undefined },
        ),
      ),
      redirect_uri: t.Optional(t.String({ example: null })),
      refresh_token: t.Optional(t.String({ example: null })),
      scope: t.Optional(t.String({ example: null })),
    },
    { example: null },
  ),
  postOauth202609TokenIntrospectOauthV3TokenIntrospectBody: t.Object(
    {
      client_id: t.Optional(t.String({ example: null })),
      client_secret: t.Optional(t.String({ example: null })),
      token: t.Optional(t.String({ example: null })),
      token_type_hint: t.Optional(t.String({ example: null })),
    },
    { example: null },
  ),
  postOauth202609TokenRevokeOauthV3TokenRevokeBody: t.Object(
    {
      client_id: t.Optional(t.String({ example: null })),
      client_secret: t.Optional(t.String({ example: null })),
      token: t.Optional(t.String({ example: null })),
      token_type_hint: t.Optional(t.String({ example: null })),
    },
    { example: null },
  ),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
