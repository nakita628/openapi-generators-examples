import { t, type UnwrapSchema } from 'elysia'
import {
  CreateMembershipRequestSchema,
  EmptyResponseSchema,
  MembershipCompactSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  NextPageSchema,
} from '../../components/schemas'

export const MembershipsModel = {
  getMembershipsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    parent: t.Optional(t.String()),
    member: t.Optional(t.String()),
    resource_subtype: t.Optional(t.Literal('project_membership')),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(t.Array(t.UnionEnum(['offset', 'path', 'uri'], { default: undefined }))),
  }),
  getMembershipsResponse200: t.Object({
    data: t.Optional(t.Array(MembershipCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  createMembershipQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  createMembershipBody: t.Object({ data: t.Optional(CreateMembershipRequestSchema) }),
  createMembershipResponse201: t.Object({ data: t.Optional(MembershipResponseSchema) }),
  getMembershipParams: t.Object({ membership_gid: t.String() }),
  getMembershipQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  getMembershipResponse200: t.Object({ data: t.Optional(MembershipResponseSchema) }),
  updateMembershipParams: t.Object({ membership_gid: t.String() }),
  updateMembershipQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  updateMembershipBody: t.Object({ data: t.Optional(MembershipRequestSchema) }),
  updateMembershipResponse200: t.Object({ data: t.Optional(MembershipResponseSchema) }),
  deleteMembershipParams: t.Object({ membership_gid: t.String() }),
  deleteMembershipQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteMembershipResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type MembershipsModel = {
  [k in keyof typeof MembershipsModel]: UnwrapSchema<(typeof MembershipsModel)[k]>
}
