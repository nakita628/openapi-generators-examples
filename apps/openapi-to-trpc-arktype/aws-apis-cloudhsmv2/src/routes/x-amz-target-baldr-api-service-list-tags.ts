import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceListTagsRouter = t.router({
  postXAmzTargetBaldrApiServiceListTags: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceId: type(ResourceIdSchema).and(
          type('unknown').describe(
            'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
          ),
        ),
      }),
    )
    .output(ListTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
