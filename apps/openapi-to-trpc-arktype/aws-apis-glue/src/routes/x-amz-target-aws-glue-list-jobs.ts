import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListJobsResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListJobsRouter = t.router({
  postXAmzTargetAWSGlueListJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('Specifies to return only these tagged resources.'),
        ),
      }),
    )
    .output(ListJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
