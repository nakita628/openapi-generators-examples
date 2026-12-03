import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GroupEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  UserEntitySchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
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
        'ids?': 'string',
      }),
    )
    .output(type(GroupEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure.output(GroupEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupsGroupIdMembershipsUserId: t.procedure
    .input(
      type({
        group_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        user_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdMembershipsUserId: t.procedure
    .input(
      type({
        group_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        user_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(GroupUserEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdPermissions: t.procedure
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
        group_id: 'string',
        'user_id?': 'string',
        'include_groups?': 'boolean',
      }),
    )
    .output(type(PermissionEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdUsers: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        group_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(GroupUserEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdUsers: t.procedure
    .input(type({ group_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(UserEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(GroupEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(GroupEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
