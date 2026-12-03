import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SurveySchema } from '../components'

const t = initTRPC.create()

export const surveysRouter = t.router({
  getSurveys: t.procedure.output(type(SurveySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
