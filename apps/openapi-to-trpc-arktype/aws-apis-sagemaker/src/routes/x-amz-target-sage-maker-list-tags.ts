import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsOutputSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTagsRouter = t.router({
  postXAmzTargetSageMakerListTags: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceArn: type(ResourceArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve.',
          ),
        ),
      }),
    )
    .output(ListTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
