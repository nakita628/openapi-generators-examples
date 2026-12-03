import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const surveyRouter = t.router({
  getSurveyResponsesConversationUuid: t.procedure
    .input(type({ conversation_uuid: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
