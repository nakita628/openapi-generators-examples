import { t, type UnwrapSchema } from 'elysia'

export const WorkspacesModel = {
  getWorkspacesByWorkspace_slugParams: t.Object({ workspace_slug: t.String() }),
  getWorkspacesByWorkspace_slugQuery: t.Object({
    include_orbit_level_counts: t.Optional(t.Boolean()),
  }),
} as const

export type WorkspacesModel = {
  [k in keyof typeof WorkspacesModel]: UnwrapSchema<(typeof WorkspacesModel)[k]>
}
