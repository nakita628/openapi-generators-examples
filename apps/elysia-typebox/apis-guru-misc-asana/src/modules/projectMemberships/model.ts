import { t, type UnwrapSchema } from 'elysia'
import { ProjectMembershipResponseSchema } from '../../components/schemas'

export const ProjectMembershipsModel = {
  getProjectMembershipParams: t.Object({ project_membership_gid: t.String() }),
  getProjectMembershipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getProjectMembershipResponse200: t.Object({ data: t.Optional(ProjectMembershipResponseSchema) }),
} as const

export type ProjectMembershipsModel = {
  [k in keyof typeof ProjectMembershipsModel]: UnwrapSchema<(typeof ProjectMembershipsModel)[k]>
}
