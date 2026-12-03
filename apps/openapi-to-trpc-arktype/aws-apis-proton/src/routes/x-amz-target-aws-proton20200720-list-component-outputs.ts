import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListComponentOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListComponentOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListComponentOutputs: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        componentName: type(ResourceNameSchema).and(
          type('unknown').describe('The name of the component whose outputs you want.'),
        ),
      }),
    )
    .output(ListComponentOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
