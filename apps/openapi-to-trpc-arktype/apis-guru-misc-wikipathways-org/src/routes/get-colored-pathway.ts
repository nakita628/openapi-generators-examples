import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getColoredPathwayRouter = t.router({
  getGetColoredPathway: t.procedure
    .input(
      type({
        pwId: 'string',
        revision: 'string',
        graphId: 'unknown[]',
        color: 'unknown[]',
        fileType: 'string',
        'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
