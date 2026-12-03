import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServiceInstanceOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceInstanceOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceInstanceOutputs: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        serviceInstanceName: type(ResourceNameSchema).and(
          type('unknown').describe('The name of the service instance whose outputs you want.'),
        ),
        serviceName: type(ResourceNameSchema).and(
          type('unknown').describe(
            'The name of the service that <code>serviceInstanceName</code> is associated to.',
          ),
        ),
      }),
    )
    .output(ListServiceInstanceOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
