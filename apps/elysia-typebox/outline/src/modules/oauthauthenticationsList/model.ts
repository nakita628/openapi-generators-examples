import { t, type UnwrapSchema } from 'elysia'
import { OAuthAuthenticationSchema, PaginationSchema, PolicySchema } from '../../components/schemas'

export const OauthauthenticationsListModel = {
  oauthAuthenticationsListResponse200: t.Object({
    data: t.Optional(t.Array(OAuthAuthenticationSchema)),
    policies: t.Optional(t.Array(PolicySchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  oauthAuthenticationsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type OauthauthenticationsListModel = {
  [k in keyof typeof OauthauthenticationsListModel]: UnwrapSchema<
    (typeof OauthauthenticationsListModel)[k]
  >
}
