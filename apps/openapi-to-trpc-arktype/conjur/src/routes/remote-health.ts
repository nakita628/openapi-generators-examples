import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const remoteHealthRouter = t.router({
  getRemoteHealthRemote: t.procedure
    .input(type({ remote: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
