import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListMedicalTranscriptionJobsResponseSchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListMedicalTranscriptionJobsRouter = t.router({
  postXAmzTargetTranscribeListMedicalTranscriptionJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Status?': type(TranscriptionJobStatusSchema).and(
          type('unknown').describe(
            "Returns only medical transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all medical transcription jobs are returned.",
          ),
        ),
        'JobNameContains?': type(TranscriptionJobNameSchema).and(
          type('unknown').describe(
            'Returns only the medical transcription jobs that contain the specified string. The search is not case sensitive.',
          ),
        ),
      }),
    )
    .output(ListMedicalTranscriptionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
