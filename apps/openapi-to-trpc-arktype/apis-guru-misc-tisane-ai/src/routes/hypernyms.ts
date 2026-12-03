import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hypernymsRouter = t.router({
  getHypernyms: t.procedure
    .input(type({ 'family?': 'string', 'maxLevel?': 'string' }))
    .output(type(type('number | string').array()).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
