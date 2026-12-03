import { t, type UnwrapSchema } from 'elysia'
import { WorkspaceSchema } from '../../components/schemas'

export const WorkspacesModel = {
  listWorkspacesResponse200: t.Array(WorkspaceSchema),
  isDomainAllowedResponse200: t.Boolean(),
  getSessionWorkspaceStatusBody: t.Object({ workspace_ids: t.Array(t.String()) }),
  getSessionWorkspaceStatusResponse200: t.Record(
    t.String(),
    t.UnionEnum(['active', 'archived', 'deleted'], { default: undefined }),
  ),
  getSessionWorkspaceRetentionBody: t.Object({ workspace_ids: t.Array(t.String()) }),
  getSessionWorkspaceRetentionResponse200: t.Record(
    t.String(),
    t.Integer({ maximum: 9007199254740991 }),
  ),
  listWorkspacesAsSuperAdminQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listWorkspacesAsSuperAdminResponse200: t.Array(WorkspaceSchema),
  existsWorkspaceBody: t.Object({ id: t.String() }),
  existsUsernameBody: t.Object({ id: t.String(), username: t.String() }),
  unarchiveWorkspaceParams: t.Object({ workspace: t.String() }),
  deleteWorkspaceParams: t.Object({ workspace: t.String() }),
  deleteWorkspaceQuery: t.Object({ only_delete_forks: t.Optional(t.Boolean()) }),
} as const

export type WorkspacesModel = {
  [k in keyof typeof WorkspacesModel]: UnwrapSchema<(typeof WorkspacesModel)[k]>
}
