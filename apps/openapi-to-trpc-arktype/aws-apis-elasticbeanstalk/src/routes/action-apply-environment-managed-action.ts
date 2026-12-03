import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionApplyEnvironmentManagedActionRouter = t.router({
  getActionApplyEnvironmentManagedAction: t.procedure
    .input(
      type({
        'EnvironmentName?': 'string',
        'EnvironmentId?': 'string',
        ActionId: 'string',
        Action: "'ApplyEnvironmentManagedAction'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplyEnvironmentManagedAction: t.procedure
    .input(type({ Action: "'ApplyEnvironmentManagedAction'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
