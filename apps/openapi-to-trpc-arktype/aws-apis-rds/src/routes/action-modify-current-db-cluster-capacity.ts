import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyCurrentDBClusterCapacityRouter = t.router({
  getActionModifyCurrentDBClusterCapacity: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        'Capacity?': 'number.integer',
        'SecondsBeforeTimeout?': 'number.integer',
        'TimeoutAction?': 'string',
        Action: "'ModifyCurrentDBClusterCapacity'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCurrentDBClusterCapacity: t.procedure
    .input(type({ Action: "'ModifyCurrentDBClusterCapacity'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
