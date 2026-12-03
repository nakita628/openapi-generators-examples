import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetTrackingOptionsRouter = t.router({
  getActionDeleteConfigurationSetTrackingOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: 'string',
        Action: "'DeleteConfigurationSetTrackingOptions'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSetTrackingOptions: t.procedure
    .input(type({ Action: "'DeleteConfigurationSetTrackingOptions'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
