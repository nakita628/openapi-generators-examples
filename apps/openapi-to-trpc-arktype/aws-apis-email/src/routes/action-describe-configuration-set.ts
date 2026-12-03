import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConfigurationSetAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConfigurationSetRouter = t.router({
  getActionDescribeConfigurationSet: t.procedure
    .input(
      type({
        ConfigurationSetName: 'string',
        'ConfigurationSetAttributeNames?': type(ConfigurationSetAttributeSchema).array(),
        Action: "'DescribeConfigurationSet'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConfigurationSet: t.procedure
    .input(type({ Action: "'DescribeConfigurationSet'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
