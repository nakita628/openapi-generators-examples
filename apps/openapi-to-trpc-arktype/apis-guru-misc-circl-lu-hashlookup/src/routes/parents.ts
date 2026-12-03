import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const parentsRouter = t.router({
  getParentsSha1CountCursor: t.procedure
    .input(type({ sha1: 'string', count: 'number.integer', cursor: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
