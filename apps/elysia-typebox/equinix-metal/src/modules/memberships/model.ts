import { t, type UnwrapSchema } from 'elysia'

export const MembershipsModel = {
  findMembershipByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findMembershipByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  updateMembershipParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateMembershipQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  deleteMembershipParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type MembershipsModel = {
  [k in keyof typeof MembershipsModel]: UnwrapSchema<(typeof MembershipsModel)[k]>
}
