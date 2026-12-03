import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SurveyResponseSchema } from '../components'

const t = initTRPC.create()

export const surveyDefinitionsRouter = t.router({
  getSurveyDefinitionsSurveyId: t.procedure
    .input(type({ SurveyId: 'string' }))
    .output(SurveyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
