import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteConfigurationSetRouter = t.router({
  getActionDeleteConfigurationSet: t.procedure
    .input(
      type({
        ConfigurationSetName: 'string',
        Action: "'DeleteConfigurationSet'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationSet: t.procedure
    .input(type({ Action: "'DeleteConfigurationSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
