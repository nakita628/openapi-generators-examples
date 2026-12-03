import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetEventDestinationRouter = t.router({
  getActionDeleteConfigurationSetEventDestination: t.procedure
    .input(
      type({
        ConfigurationSetName: 'string',
        EventDestinationName: 'string',
        Action: "'DeleteConfigurationSetEventDestination'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSetEventDestination: t.procedure
    .input(type({ Action: "'DeleteConfigurationSetEventDestination'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
