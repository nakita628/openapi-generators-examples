import { t, type UnwrapSchema } from 'elysia'
import { WorkspaceMembershipResponseSchema } from '../../components/schemas'

export const WorkspaceMembershipsModel = {
  getWorkspaceMembershipParams: t.Object({ workspace_membership_gid: t.String() }),
  getWorkspaceMembershipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getWorkspaceMembershipResponse200: t.Object({
    data: t.Optional(WorkspaceMembershipResponseSchema),
  }),
} as const

export type WorkspaceMembershipsModel = {
  [k in keyof typeof WorkspaceMembershipsModel]: UnwrapSchema<(typeof WorkspaceMembershipsModel)[k]>
}
