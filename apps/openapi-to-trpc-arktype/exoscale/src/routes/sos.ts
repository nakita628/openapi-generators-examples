import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sosRouter = t.router({
  getSosBucketPresignedUrl: t.procedure
    .input(type({ bucket: 'string', 'key?': 'string' }))
    .output(type({ 'url?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
