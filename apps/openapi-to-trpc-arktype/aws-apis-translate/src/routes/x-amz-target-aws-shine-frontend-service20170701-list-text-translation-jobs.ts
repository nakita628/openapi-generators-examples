import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTextTranslationJobsResponseSchema,
  TextTranslationJobFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(TextTranslationJobFilterSchema).and(
          type('unknown').describe(
            'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
          ),
        ),
      }),
    )
    .output(ListTextTranslationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
