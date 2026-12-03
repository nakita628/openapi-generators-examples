import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const areasRouter = t.router({
  getAreas: t.procedure.input(type({ 'format?': "'json' | 'xml'" })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
