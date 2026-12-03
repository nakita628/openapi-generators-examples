import { t, type UnwrapSchema } from 'elysia'
import { InterviewSchema, SurveyDetailSchema } from '../../components/schemas'

export const SurveysModel = {
  getSurveysResponse200: t.Array(SurveyDetailSchema),
  getSurveysBySurveyIdInterviewsParams: t.Object({ surveyId: t.String({ format: 'uuid' }) }),
  getSurveysBySurveyIdInterviewsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getSurveysBySurveyIdInterviewsResponse200: t.Array(InterviewSchema),
  getSurveysBySurveyIdMetadataParams: t.Object({ surveyId: t.String({ format: 'uuid' }) }),
} as const

export type SurveysModel = {
  [k in keyof typeof SurveysModel]: UnwrapSchema<(typeof SurveysModel)[k]>
}
