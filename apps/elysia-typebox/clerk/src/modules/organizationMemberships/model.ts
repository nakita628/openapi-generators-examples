import { t, type UnwrapSchema } from 'elysia'

export const OrganizationMembershipsModel = {
  InstanceGetOrganizationMembershipsQuery: t.Object({
    order_by: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type OrganizationMembershipsModel = {
  [k in keyof typeof OrganizationMembershipsModel]: UnwrapSchema<
    (typeof OrganizationMembershipsModel)[k]
  >
}
