import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, ResourceARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResource: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceARN: type(ResourceARNSchema).and(
          type('unknown').describe(
            'The ARN of the Amazon FSx resource that will have its tags listed.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
