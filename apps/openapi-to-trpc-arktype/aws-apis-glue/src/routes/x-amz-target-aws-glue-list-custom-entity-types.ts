import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCustomEntityTypesResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListCustomEntityTypesRouter = t.router({
  postXAmzTargetAWSGlueListCustomEntityTypes: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('A list of key-value pair tags.'),
        ),
      }),
    )
    .output(ListCustomEntityTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
