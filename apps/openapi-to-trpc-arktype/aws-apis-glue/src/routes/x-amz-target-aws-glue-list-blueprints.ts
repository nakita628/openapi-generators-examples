import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListBlueprintsResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListBlueprintsRouter = t.router({
  postXAmzTargetAWSGlueListBlueprints: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('Filters the list by an Amazon Web Services resource tag.'),
        ),
      }),
    )
    .output(ListBlueprintsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
