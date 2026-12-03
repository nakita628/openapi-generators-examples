import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableReachabilityAnalyzerOrganizationSharingRouter = t.router({
  getActionEnableReachabilityAnalyzerOrganizationSharing: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'EnableReachabilityAnalyzerOrganizationSharing'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableReachabilityAnalyzerOrganizationSharing: t.procedure
    .input(
      type({ Action: "'EnableReachabilityAnalyzerOrganizationSharing'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
