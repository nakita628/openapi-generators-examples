import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getPathwayAsRouter = t.router({
  getGetPathwayAs: t.procedure
    .input(
      type({
        fileType: 'string',
        pwId: 'string',
        'revision?': 'number.integer',
        'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
