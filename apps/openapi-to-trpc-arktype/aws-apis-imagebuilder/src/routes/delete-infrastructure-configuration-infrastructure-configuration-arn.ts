import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteInfrastructureConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteInfrastructureConfigurationInfrastructureConfigurationArnRouter = t.router({
  deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArn: t.procedure
    .input(
      type({
        infrastructureConfigurationArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      }),
    )
    .output(DeleteInfrastructureConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
