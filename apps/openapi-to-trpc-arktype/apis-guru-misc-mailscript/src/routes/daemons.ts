import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const daemonsRouter = t.router({
  getDaemonsDaemonToken: t.procedure
    .input(type({ daemon: 'string' }))
    .output(type({ token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
