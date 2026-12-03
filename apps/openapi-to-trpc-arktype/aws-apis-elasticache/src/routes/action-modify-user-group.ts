import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserIdSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyUserGroupRouter = t.router({
  getActionModifyUserGroup: t.procedure
    .input(
      type({
        UserGroupId: 'string',
        'UserIdsToAdd?': type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        'UserIdsToRemove?': type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        Action: "'ModifyUserGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUserGroup: t.procedure
    .input(type({ Action: "'ModifyUserGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
