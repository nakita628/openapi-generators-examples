import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteUserGroupRouter = t.router({
  getActionDeleteUserGroup: t.procedure
    .input(type({ UserGroupId: 'string', Action: "'DeleteUserGroup'", Version: "'2015-02-02'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteUserGroup: t.procedure
    .input(type({ Action: "'DeleteUserGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
