import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Suggest: t.procedure
    .input(type({ term: 'string' }))
    .output(type({ '?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
