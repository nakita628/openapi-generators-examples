import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hyponymsRouter = t.router({
  getHyponyms: t.procedure.input(type({ 'family?': 'string', 'maxLevel?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
