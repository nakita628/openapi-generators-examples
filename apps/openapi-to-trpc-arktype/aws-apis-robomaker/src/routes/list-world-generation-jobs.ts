import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListWorldGenerationJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldGenerationJobsRouter = t.router({
  postListWorldGenerationJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(type(FilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
          ),
      }),
    )
    .output(ListWorldGenerationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
