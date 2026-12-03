import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const typesRouter = t.router({
  getTypes: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTypesType: t.procedure
    .input(type({ type: 'string' }))
    .output(type(CardResumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
