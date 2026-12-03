import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLaunchConfigurationsRouter = t.router({
  getActionDescribeLaunchConfigurations: t.procedure
    .input(
      type({
        'LaunchConfigurationNames?': type(XmlStringMaxLen255Schema).array(),
        'NextToken?': 'string',
        'MaxRecords?': 'number.integer',
        Action: "'DescribeLaunchConfigurations'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLaunchConfigurations: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeLaunchConfigurations'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
