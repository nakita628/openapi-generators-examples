import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const restMethodFlickrTestEchoRouter = t.router({
  getRestMethodFlickrTestEcho: t.procedure
    .input(type({ api_key: 'string', 'echo?': 'string' }))
    .output(type({ 'echo?': type({ '_content?': 'string' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
