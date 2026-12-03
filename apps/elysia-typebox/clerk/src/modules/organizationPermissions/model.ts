import { t, type UnwrapSchema } from 'elysia'

export const OrganizationPermissionsModel = {
  ListOrganizationPermissionsQuery: t.Object({
    query: t.Optional(t.String()),
    order_by: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  CreateOrganizationPermissionBody: t.Object({
    name: t.String({ description: 'The name of the permission.' }),
    key: t.String({
      description:
        'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
    }),
    description: t.Optional(t.String({ description: 'A description of the permission.' })),
  }),
  GetOrganizationPermissionParams: t.Object({ permission_id: t.String() }),
  DeleteOrganizationPermissionParams: t.Object({ permission_id: t.String() }),
  UpdateOrganizationPermissionParams: t.Object({ permission_id: t.String() }),
  UpdateOrganizationPermissionBody: t.Object({
    name: t.Optional(t.String({ description: 'The name of the permission.' })),
    key: t.Optional(
      t.String({
        description:
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the permission.' })),
  }),
} as const

export type OrganizationPermissionsModel = {
  [k in keyof typeof OrganizationPermissionsModel]: UnwrapSchema<
    (typeof OrganizationPermissionsModel)[k]
  >
}
