import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterSnapshotAttributeRouter = t.router({
  getActionModifyDBClusterSnapshotAttribute: t.procedure
    .input(
      type({
        DBClusterSnapshotIdentifier: 'string',
        AttributeName: 'string',
        'ValuesToAdd?': type(type(StringSchema).and('unknown')).array(),
        'ValuesToRemove?': type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifyDBClusterSnapshotAttribute'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterSnapshotAttribute: t.procedure
    .input(type({ Action: "'ModifyDBClusterSnapshotAttribute'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
