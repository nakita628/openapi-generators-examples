import { t, type UnwrapSchema } from 'elysia'
import { ProjectMembershipNormalResponseSchema } from '../../components/schemas'

export const ProjectMembershipsModel = {
  getProjectMembershipParams: t.Object({ project_membership_gid: t.String() }),
  getProjectMembershipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'access_level',
            'member',
            'member.name',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'project',
            'project.name',
            'project.resource_subtype',
            'user',
            'user.name',
            'write_access',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getProjectMembershipResponse200: t.Object({
    data: t.Optional(ProjectMembershipNormalResponseSchema),
  }),
} as const

export type ProjectMembershipsModel = {
  [k in keyof typeof ProjectMembershipsModel]: UnwrapSchema<(typeof ProjectMembershipsModel)[k]>
}
