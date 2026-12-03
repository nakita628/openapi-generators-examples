import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const preflightRouter = t.router({
  putPreflightAutocheckinTicketnumber: t.procedure
    .input(type({ ticketnumber: 'string', emailAddress: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
