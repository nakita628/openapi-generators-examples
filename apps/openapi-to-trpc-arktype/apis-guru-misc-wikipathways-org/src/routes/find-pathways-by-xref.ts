import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const findPathwaysByXrefRouter = t.router({
  getFindPathwaysByXref: t.procedure
    .input(
      type({
        ids: 'unknown[]',
        'codes?': 'unknown[]',
        'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
