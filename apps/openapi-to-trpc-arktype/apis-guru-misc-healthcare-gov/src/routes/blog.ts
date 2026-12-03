import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const blogRouter = t.router({
  getBlogPageNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", pageName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
