import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  getOauthAuthorizeQuery: t.Object({
    response_type: t.String(),
    client_id: t.String(),
    redirect_uri: t.String(),
    scope: t.Optional(t.String()),
    force_login: t.Optional(t.Boolean()),
  }),
  postOauthTokenResponse200: t.Object({
    access_token: t.Optional(t.String({ example: 'ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0' })),
    created_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1573979017, description: 'UNIX timestamp' }),
    ),
    scope: t.Optional(t.String({ example: 'read write follow push' })),
    token_type: t.Optional(t.String({ example: 'Bearer' })),
  }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
