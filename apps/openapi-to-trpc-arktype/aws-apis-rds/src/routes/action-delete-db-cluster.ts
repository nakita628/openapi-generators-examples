import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBClusterRouter = t.router({
  getActionDeleteDBCluster: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        'SkipFinalSnapshot?': 'boolean',
        'FinalDBSnapshotIdentifier?': 'string',
        'DeleteAutomatedBackups?': 'boolean',
        Action: "'DeleteDBCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBCluster: t.procedure
    .input(type({ Action: "'DeleteDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
