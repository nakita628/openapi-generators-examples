import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPageNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", pageName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStateNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", stateName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
