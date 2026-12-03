import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apodRouter = t.router({
  getApod: t.procedure
    .input(type({ 'date?': 'string', 'hd?': 'boolean' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
