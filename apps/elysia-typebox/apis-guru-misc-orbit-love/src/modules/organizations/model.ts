import { t, type UnwrapSchema } from 'elysia'

export const OrganizationsModel = {
  getByWorkspace_slugOrganizationsParams: t.Object({ workspace_slug: t.String() }),
  getByWorkspace_slugOrganizationsQuery: t.Object({
    query: t.Optional(t.String()),
    page: t.Optional(t.String()),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    items: t.Optional(t.UnionEnum(['10', '50', '100'], { default: undefined })),
    sort: t.Optional(
      t.UnionEnum(['name', 'website', 'members_count', 'employees_count'], { default: undefined }),
    ),
  }),
  getByWorkspace_slugOrganizationsByOrganization_idParams: t.Object({
    workspace_slug: t.String(),
    organization_id: t.String(),
  }),
  putByWorkspace_slugOrganizationsByOrganization_idParams: t.Object({
    workspace_slug: t.String(),
    organization_id: t.String(),
  }),
  getByWorkspace_slugOrganizationsByOrganization_idActivitiesParams: t.Object({
    workspace_slug: t.String(),
    organization_id: t.String(),
  }),
  getByWorkspace_slugOrganizationsByOrganization_idActivitiesQuery: t.Object({
    page: t.Optional(t.String()),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    items: t.Optional(t.UnionEnum(['10', '50', '100'], { default: undefined })),
    sort: t.Optional(t.UnionEnum(['occurred_at', 'member'], { default: undefined })),
    activity_type: t.Optional(
      t.UnionEnum(['content', 'custom', 'discord', 'discourse', 'github', 'slack', 'twitter'], {
        default: undefined,
      }),
    ),
  }),
  getByWorkspace_slugOrganizationsByOrganization_idMembersParams: t.Object({
    workspace_slug: t.String(),
    organization_id: t.String(),
  }),
  getByWorkspace_slugOrganizationsByOrganization_idMembersQuery: t.Object({
    page: t.Optional(t.String()),
    items: t.Optional(t.UnionEnum(['10', '50', '100'], { default: undefined })),
  }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
