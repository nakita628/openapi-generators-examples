import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentClassificationJobFilterSchema,
  ListDocumentClassificationJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDocumentClassificationJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListDocumentClassificationJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(DocumentClassificationJobFilterSchema).and(
          type('unknown').describe(
            'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
          ),
        ),
      }),
    )
    .output(ListDocumentClassificationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
