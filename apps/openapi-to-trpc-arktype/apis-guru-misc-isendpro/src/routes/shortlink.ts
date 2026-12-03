import { initTRPC, TRPCError } from '@trpc/server'
import { ShortlinkRequestSchema, ShortlinkResponseSchema } from '../components'

const t = initTRPC.create()

export const shortlinkRouter = t.router({
  postShortlink: t.procedure
    .input(ShortlinkRequestSchema)
    .output(ShortlinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
