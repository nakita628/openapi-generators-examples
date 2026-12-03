import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, RoleSchema, RolesSchema } from '../components'

const t = initTRPC.create()

export const organizationRolesRouter = t.router({
  getOrganizationRoles: t.procedure
    .input(
      type({
        'query?': 'string',
        'order_by?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(RolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationRoles: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the new organization role'),
        key: type('string').describe(
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        ),
        'description?': type('string | null').describe('Optional description for the role'),
        'permissions?': type('string[] | null').describe(
          'Array of permission IDs to assign to the role',
        ),
        'include_in_initial_role_set?': type('boolean | null').describe(
          'Whether this role should be included in the initial role set',
        ),
        '+': 'reject',
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationRolesOrganizationRoleId: t.procedure
    .input(type({ organization_role_id: 'string' }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationRolesOrganizationRoleId: t.procedure
    .input(type({ organization_role_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationRolesOrganizationRoleId: t.procedure
    .input(
      type({
        organization_role_id: 'string',
        'name?': type('string | null').describe('The new name for the organization role'),
        'key?': type('string | null').describe(
          "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
        ),
        'description?': type('string | null').describe('Optional description for the role'),
        'permissions?': type('string[] | null').describe(
          'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
        ),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationRolesOrganizationRoleIdPermissionsPermissionId: t.procedure
    .input(type({ organization_role_id: 'string', permission_id: 'string' }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId: t.procedure
    .input(type({ organization_role_id: 'string', permission_id: 'string' }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
