import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getPathwayHistoryRouter = t.router({
  getGetPathwayHistory: t.procedure
    .input(
      type({
        pwId: 'string',
        timestamp: 'string',
        'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
