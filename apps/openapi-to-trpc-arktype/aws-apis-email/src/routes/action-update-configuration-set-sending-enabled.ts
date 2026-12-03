import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionUpdateConfigurationSetSendingEnabledRouter = t.router({
  getActionUpdateConfigurationSetSendingEnabled: t.procedure
    .input(
      type({
        ConfigurationSetName: 'string',
        Enabled: 'boolean',
        Action: "'UpdateConfigurationSetSendingEnabled'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateConfigurationSetSendingEnabled: t.procedure
    .input(type({ Action: "'UpdateConfigurationSetSendingEnabled'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
