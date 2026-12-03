import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceOutputSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListTagsForResourceRouter = t.router({
  postXAmzTargetCodePipeline20150709ListTagsForResource: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        resourceArn: type(ResourceArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the resource to get tags for.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
