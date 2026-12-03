import { t, type UnwrapSchema } from 'elysia'
import {
  QualityEvaluationDoneSchema,
  QualityEvaluationFailedSchema,
} from '../../components/schemas'

export const V1Model = {
  createVoiceTranslateJobQuery: t.Object({ include: t.Optional(t.Array(t.Literal('signed_url'))) }),
  getVoiceTranslateJobStatusParams: t.Object({
    job_id: t.String({ format: 'uuid', example: 'a74d88fb-ed2a-4943-a664-a4512398b994' }),
  }),
  getVoiceTranslateJobStatusQuery: t.Object({
    include: t.Optional(t.Array(t.Literal('signed_url'))),
  }),
  pollQualityEvaluationParams: t.Object({
    job_id: t.String({ example: '04DE5AD98A02647D83285A36021911C6' }),
  }),
  pollQualityEvaluationResponse200: t.Union([
    QualityEvaluationDoneSchema,
    QualityEvaluationFailedSchema,
  ]),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
