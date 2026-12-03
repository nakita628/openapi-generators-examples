import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResultSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListTagsForResourceRouter = t.router({
  postXAmzTargetDirectoryService20150416ListTagsForResource: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ResourceId: type(ResourceIdSchema).and(
          type('unknown').describe(
            'Identifier (ID) of the directory for which you want to retrieve tags.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
