import { t, type UnwrapSchema } from 'elysia'
import { OAuthClientSchema, PaginationSchema, PolicySchema } from '../../components/schemas'

export const OauthclientsListModel = {
  oauthClientsListResponse200: t.Object({
    data: t.Optional(t.Array(OAuthClientSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  oauthClientsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type OauthclientsListModel = {
  [k in keyof typeof OauthclientsListModel]: UnwrapSchema<(typeof OauthclientsListModel)[k]>
}
