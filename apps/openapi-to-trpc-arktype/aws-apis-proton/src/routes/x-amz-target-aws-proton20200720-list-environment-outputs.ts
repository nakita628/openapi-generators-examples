import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListEnvironmentOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentOutputs: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        environmentName: type(ResourceNameSchema).and(
          type('unknown').describe('The environment name.'),
        ),
      }),
    )
    .output(ListEnvironmentOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
