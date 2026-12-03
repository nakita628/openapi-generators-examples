import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const dexIdsRouter = t.router({
  getDexIds: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDexIdsDexId: t.procedure
    .input(type({ dexId: 'string' }))
    .output(type(CardResumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
