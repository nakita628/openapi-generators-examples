import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getPathwaysByParentOntologyTermRouter = t.router({
  getGetPathwaysByParentOntologyTerm: t.procedure
    .input(type({ term: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
