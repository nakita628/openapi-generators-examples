import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListWorldExportJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldExportJobsRouter = t.router({
  postListWorldExportJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(type(FilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
          ),
      }),
    )
    .output(ListWorldExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
