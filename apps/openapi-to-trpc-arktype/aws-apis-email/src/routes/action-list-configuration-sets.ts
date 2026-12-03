import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListConfigurationSetsRouter = t.router({
  getActionListConfigurationSets: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxItems?': 'number.integer',
        Action: "'ListConfigurationSets'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListConfigurationSets: t.procedure
    .input(type({ Action: "'ListConfigurationSets'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
