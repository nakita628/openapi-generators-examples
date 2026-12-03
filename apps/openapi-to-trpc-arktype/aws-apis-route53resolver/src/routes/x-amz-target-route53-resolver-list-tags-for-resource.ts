import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListTagsForResourceRouter = t.router({
  postXAmzTargetRoute53ResolverListTagsForResource: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceArn: type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
