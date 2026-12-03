import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDistributionConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDistributionConfigurationDistributionConfigurationArnRouter = t.router({
  getGetDistributionConfigurationDistributionConfigurationArn: t.procedure
    .input(
      type({
        distributionConfigurationArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        ),
      }),
    )
    .output(GetDistributionConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
