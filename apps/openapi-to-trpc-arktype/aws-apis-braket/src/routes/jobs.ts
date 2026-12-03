import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchJobsFilterSchema, SearchJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  postJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        filters: type(type(SearchJobsFilterSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe('The filter values to use when searching for a job.'),
      }),
    )
    .output(SearchJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
