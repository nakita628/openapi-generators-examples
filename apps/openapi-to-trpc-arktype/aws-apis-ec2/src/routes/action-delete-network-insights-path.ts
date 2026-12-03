import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsPathRouter = t.router({
  getActionDeleteNetworkInsightsPath: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        NetworkInsightsPathId: 'string',
        Action: "'DeleteNetworkInsightsPath'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsPath: t.procedure
    .input(type({ Action: "'DeleteNetworkInsightsPath'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
