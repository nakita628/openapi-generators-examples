import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListTagsForResourceRouter = t.router({
  postXAmzTargetTimestream20181101ListTagsForResource: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceARN: type(AmazonResourceNameSchema).and(
          type('unknown').describe(
            'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
