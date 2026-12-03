import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCrawlersResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListCrawlersRouter = t.router({
  postXAmzTargetAWSGlueListCrawlers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('Specifies to return only these tagged resources.'),
        ),
      }),
    )
    .output(ListCrawlersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
