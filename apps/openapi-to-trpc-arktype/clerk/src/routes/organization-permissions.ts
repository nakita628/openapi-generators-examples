import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, PermissionSchema, PermissionsSchema } from '../components'

const t = initTRPC.create()

export const organizationPermissionsRouter = t.router({
  getOrganizationPermissions: t.procedure
    .input(
      type({
        'query?': 'string',
        'order_by?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationPermissions: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the permission.'),
        key: type('string').describe(
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        ),
        'description?': type('string').describe('A description of the permission.'),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationPermissionsPermissionId: t.procedure
    .input(type({ permission_id: 'string' }))
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationPermissionsPermissionId: t.procedure
    .input(type({ permission_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationPermissionsPermissionId: t.procedure
    .input(
      type({
        permission_id: 'string',
        'name?': type('string').describe('The name of the permission.'),
        'key?': type('string').describe(
          'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        ),
        'description?': type('string').describe('A description of the permission.'),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
