import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dagSourcesRouter = t.router({
  getDagSourcesFileToken: t.procedure
    .input(type({ file_token: 'string' }))
    .output(type({ 'content?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
