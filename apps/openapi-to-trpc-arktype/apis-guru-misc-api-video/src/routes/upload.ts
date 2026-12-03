import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VideoSchema } from '../components'

const t = initTRPC.create()

export const uploadRouter = t.router({
  postUpload: t.procedure
    .input(type({ token: 'string' }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
