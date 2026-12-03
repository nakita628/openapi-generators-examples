import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossaryPageNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", pageName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
