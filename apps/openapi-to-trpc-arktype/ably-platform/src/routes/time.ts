import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const timeRouter = t.router({
  getTime: t.procedure
    .input(type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" }))
    .output(type('number.integer[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
