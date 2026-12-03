import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceOutputSchema, ResourceARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTagsForResourceRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTagsForResource: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'Marker?': 'string',
        ResourceARN: type(ResourceARNSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
