import { t, type UnwrapSchema } from 'elysia'

export const OrganizationInvitationsModel = {
  ListInstanceOrganizationInvitationsQuery: t.Object({
    order_by: t.Optional(t.String({ default: '-created_at' })),
    status: t.Optional(
      t.UnionEnum(['pending', 'accepted', 'revoked', 'expired'], { default: undefined }),
    ),
    query: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type OrganizationInvitationsModel = {
  [k in keyof typeof OrganizationInvitationsModel]: UnwrapSchema<
    (typeof OrganizationInvitationsModel)[k]
  >
}
