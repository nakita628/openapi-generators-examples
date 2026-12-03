import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupMembershipSchema, GroupSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsUpdateUserRouter = t.router({
  postGroupsUpdateUser: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Identifier for the group'),
        userId: type('string.uuid').describe(
          'Identifier for the user whose membership should be updated',
        ),
        permission: type("'member' | 'admin'").describe(
          'The permission the user should have within the group',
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
