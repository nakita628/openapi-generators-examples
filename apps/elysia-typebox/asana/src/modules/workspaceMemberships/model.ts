import { t, type UnwrapSchema } from 'elysia'
import { WorkspaceMembershipResponseSchema } from '../../components/schemas'

export const WorkspaceMembershipsModel = {
  getWorkspaceMembershipParams: t.Object({ workspace_membership_gid: t.String() }),
  getWorkspaceMembershipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'created_at',
            'is_active',
            'is_admin',
            'is_guest',
            'is_view_only',
            'user',
            'user.name',
            'user_task_list',
            'user_task_list.name',
            'user_task_list.owner',
            'user_task_list.workspace',
            'vacation_dates',
            'vacation_dates.end_on',
            'vacation_dates.start_on',
            'workspace',
            'workspace.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getWorkspaceMembershipResponse200: t.Object({
    data: t.Optional(WorkspaceMembershipResponseSchema),
  }),
} as const

export type WorkspaceMembershipsModel = {
  [k in keyof typeof WorkspaceMembershipsModel]: UnwrapSchema<(typeof WorkspaceMembershipsModel)[k]>
}
