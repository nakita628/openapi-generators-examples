import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const trainerTypesRouter = t.router({
  getTrainerTypes: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTrainerTypesTrainerType: t.procedure
    .input(type({ 'trainer-type': 'string' }))
    .output(type(CardResumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
