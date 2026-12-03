import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCompleteMigrationRouter = t.router({
  getActionCompleteMigration: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        'Force?': 'boolean',
        Action: "'CompleteMigration'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCompleteMigration: t.procedure
    .input(type({ Action: "'CompleteMigration'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
