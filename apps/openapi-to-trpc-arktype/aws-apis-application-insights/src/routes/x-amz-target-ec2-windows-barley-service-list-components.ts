import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListComponentsResponseSchema, ResourceGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListComponentsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListComponents: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceGroupName: type(ResourceGroupNameSchema).and(
          type('unknown').describe('The name of the resource group.'),
        ),
      }),
    )
    .output(ListComponentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
