import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const suggestRouter = t.router({
  getSuggest: t.procedure
    .input(type({ q: 'string', source: "'NSIDC' | 'ADE'" }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
