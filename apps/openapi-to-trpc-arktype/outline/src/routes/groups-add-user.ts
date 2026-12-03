import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupMembershipSchema, GroupSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsAddUserRouter = t.router({
  postGroupsAddUser: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Identifier for the group'),
        userId: type('string.uuid').describe('Identifier for the user to add to the group'),
        'permission?': type("'member' | 'admin'").describe(
          "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'groups?': type(GroupSchema).array(),
          'groupMemberships?': type(GroupMembershipSchema).array(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
