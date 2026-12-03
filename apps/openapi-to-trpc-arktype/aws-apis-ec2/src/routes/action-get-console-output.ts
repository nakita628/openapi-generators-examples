import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetConsoleOutputRouter = t.router({
  getActionGetConsoleOutput: t.procedure
    .input(
      type({
        InstanceId: 'string',
        'DryRun?': 'boolean',
        'Latest?': 'boolean',
        Action: "'GetConsoleOutput'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetConsoleOutput: t.procedure
    .input(type({ Action: "'GetConsoleOutput'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
