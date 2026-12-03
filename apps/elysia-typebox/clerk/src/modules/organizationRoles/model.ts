import { t, type UnwrapSchema } from 'elysia'

export const OrganizationRolesModel = {
  ListOrganizationRolesQuery: t.Object({
    query: t.Optional(t.String()),
    order_by: t.Optional(t.String({ default: '-created_at' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  CreateOrganizationRoleBody: t.Object(
    {
      name: t.String({ description: 'The name of the new organization role' }),
      key: t.String({
        description:
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
      }),
      description: t.Optional(
        t.Union([t.String({ description: 'Optional description for the role' }), t.Null()]),
      ),
      permissions: t.Optional(
        t.Union([
          t.Array(t.String(), { description: 'Array of permission IDs to assign to the role' }),
          t.Null(),
        ]),
      ),
      include_in_initial_role_set: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Whether this role should be included in the initial role set',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  GetOrganizationRoleParams: t.Object({ organization_role_id: t.String() }),
  DeleteOrganizationRoleParams: t.Object({ organization_role_id: t.String() }),
  UpdateOrganizationRoleParams: t.Object({ organization_role_id: t.String() }),
  UpdateOrganizationRoleBody: t.Object({
    name: t.Optional(
      t.Union([t.String({ description: 'The new name for the organization role' }), t.Null()]),
    ),
    key: t.Optional(
      t.Union([
        t.String({
          description:
            "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Optional description for the role' }), t.Null()]),
    ),
    permissions: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
        }),
        t.Null(),
      ]),
    ),
  }),
  AssignPermissionToOrganizationRoleParams: t.Object({
    organization_role_id: t.String(),
    permission_id: t.String(),
  }),
  RemovePermissionFromOrganizationRoleParams: t.Object({
    organization_role_id: t.String(),
    permission_id: t.String(),
  }),
} as const

export type OrganizationRolesModel = {
  [k in keyof typeof OrganizationRolesModel]: UnwrapSchema<(typeof OrganizationRolesModel)[k]>
}
