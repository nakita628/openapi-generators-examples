import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyDBSnapshotRouter = t.router({
  getActionModifyDBSnapshot: t.procedure
    .input(
      type({
        DBSnapshotIdentifier: 'string',
        'EngineVersion?': 'string',
        'OptionGroupName?': 'string',
        Action: "'ModifyDBSnapshot'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSnapshot: t.procedure
    .input(type({ Action: "'ModifyDBSnapshot'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
