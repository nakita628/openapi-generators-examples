import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListTagsForResourceRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListTagsForResource: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceArn: type(ResourceArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
