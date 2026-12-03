import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResource: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        resourceArn: type(ResourceArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
