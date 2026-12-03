import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JobSourceFileRequestSchema,
  QualityEvaluationDoneSchema,
  QualityEvaluationFailedSchema,
  VoiceTranslateCreateJobResponseSchema,
  VoiceTranslateJobParametersRequestSchema,
  VoiceTranslateJobStatusResponseSchema,
  VoiceTranslateJobTargetRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1JobsVoiceTranslate: t.procedure
    .input(
      type({
        'include?': "'signed_url'[]",
        source_file: JobSourceFileRequestSchema,
        'parameters?': VoiceTranslateJobParametersRequestSchema,
        targets: type(type(VoiceTranslateJobTargetRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('One or more translation targets. Each target produces a separate result.'),
      }),
    )
    .output(VoiceTranslateCreateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JobsVoiceTranslateJobId: t.procedure
    .input(type({ job_id: 'string.uuid', 'include?': "'signed_url'[]" }))
    .output(VoiceTranslateJobStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QualityEvaluationsJobId: t.procedure
    .input(type({ job_id: 'string' }))
    .output(type(QualityEvaluationDoneSchema).or(QualityEvaluationFailedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
