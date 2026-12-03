import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListLogPatternSetsResponseSchema, ResourceGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListLogPatternSetsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListLogPatternSets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceGroupName: type(ResourceGroupNameSchema).and(
          type('unknown').describe('The name of the resource group.'),
        ),
      }),
    )
    .output(ListLogPatternSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
