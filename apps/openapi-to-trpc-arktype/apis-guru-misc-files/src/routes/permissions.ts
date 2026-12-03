import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PermissionEntitySchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissions: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'path?': 'string',
        'group_id?': 'string',
        'user_id?': 'string',
        'include_groups?': 'boolean',
      }),
    )
    .output(type(PermissionEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissions: t.procedure.output(PermissionEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePermissionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
