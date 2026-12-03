import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionUpdateConfigurationSetReputationMetricsEnabledRouter = t.router({
  getActionUpdateConfigurationSetReputationMetricsEnabled: t.procedure
    .input(
      type({
        ConfigurationSetName: 'string',
        Enabled: 'boolean',
        Action: "'UpdateConfigurationSetReputationMetricsEnabled'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateConfigurationSetReputationMetricsEnabled: t.procedure
    .input(
      type({ Action: "'UpdateConfigurationSetReputationMetricsEnabled'", Version: "'2010-12-01'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
