import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cityRouter = t.router({
  getCity: t.procedure
    .input(type({ key: 'string', lng: 'number', lat: 'number', 'format?': "'json' | 'xml'" }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
