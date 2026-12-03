import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTranscriptionJobsResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListTranscriptionJobsRouter = t.router({
  postXAmzTargetTranscribeListTranscriptionJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Status?': type(TranscriptionJobStatusSchema).and(
          type('unknown').describe(
            "Returns only transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all transcription jobs are returned.",
          ),
        ),
        'JobNameContains?': type(TranscriptionJobNameSchema).and(
          type('unknown').describe(
            'Returns only the transcription jobs that contain the specified string. The search is not case sensitive.',
          ),
        ),
      }),
    )
    .output(ListTranscriptionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
