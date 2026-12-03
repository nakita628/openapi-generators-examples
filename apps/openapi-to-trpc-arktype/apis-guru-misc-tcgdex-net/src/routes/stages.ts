import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const stagesRouter = t.router({
  getStages: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesStage: t.procedure
    .input(type({ stage: 'string' }))
    .output(type(CardResumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
