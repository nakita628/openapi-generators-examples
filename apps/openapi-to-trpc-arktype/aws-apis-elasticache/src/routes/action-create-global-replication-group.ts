import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateGlobalReplicationGroupRouter = t.router({
  getActionCreateGlobalReplicationGroup: t.procedure
    .input(
      type({
        GlobalReplicationGroupIdSuffix: 'string',
        'GlobalReplicationGroupDescription?': 'string',
        PrimaryReplicationGroupId: 'string',
        Action: "'CreateGlobalReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateGlobalReplicationGroup: t.procedure
    .input(type({ Action: "'CreateGlobalReplicationGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
