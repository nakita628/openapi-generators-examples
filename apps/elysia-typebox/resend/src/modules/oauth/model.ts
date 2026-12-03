import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  oauthListGrantsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  oauthRevokeGrantParams: t.Object({ oauth_grant_id: t.String() }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
