import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      type({
        'hypermedia?': "'yes' | 'no'",
        'content-type?': "'application/json' | 'text/html' | 'text/xml' | 'application/xml'",
      }),
    )
    .output(type({ 'status?': "'OK'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
