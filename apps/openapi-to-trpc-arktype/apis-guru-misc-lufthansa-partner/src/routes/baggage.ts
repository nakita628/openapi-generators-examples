import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const baggageRouter = t.router({
  getBaggageBaggagetripandcontactSearchID: t.procedure
    .input(type({ searchID: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
