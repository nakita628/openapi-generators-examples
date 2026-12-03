import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

const t = initTRPC.create()

export const SurveysRouter = t.router({
  getSurveys: t.procedure.output(type(SurveyDetailSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSurveysSurveyIdInterviews: t.procedure
    .input(
      type({
        surveyId: 'string.uuid',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(InterviewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSurveysSurveyIdMetadata: t.procedure
    .input(type({ surveyId: 'string.uuid' }))
    .output(SurveyMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
