import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const updatePathwayRouter = t.router({
  getUpdatePathway: t.procedure
    .input(
      type({
        pwId: 'string',
        description: 'string',
        gpml: 'string',
        revision: 'number.integer',
        auth: 'string',
        username: 'string',
        'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
