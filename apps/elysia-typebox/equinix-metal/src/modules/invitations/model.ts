import { t, type UnwrapSchema } from 'elysia'

export const InvitationsModel = {
  findInvitationsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  findInvitationByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findInvitationByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  acceptInvitationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  acceptInvitationQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  declineInvitationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type InvitationsModel = {
  [k in keyof typeof InvitationsModel]: UnwrapSchema<(typeof InvitationsModel)[k]>
}
