import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, TaggableResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListTagsForResourceRouter = t.router({
  postXAmzTargetFmrsServiceListTagsForResource: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceArn: type(TaggableResourceArnSchema).and(
          type('unknown').describe(
            'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
