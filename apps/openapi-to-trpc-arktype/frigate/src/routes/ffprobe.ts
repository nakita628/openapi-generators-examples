import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ffprobeRouter = t.router({
  getFfprobe: t.procedure
    .input(type({ 'paths?': 'string', 'detailed?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFfprobeSnapshot: t.procedure
    .input(type({ 'url?': 'string', 'timeout?': 'number.integer' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
