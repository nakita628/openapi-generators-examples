import { initTRPC, TRPCError } from '@trpc/server'
import { SyncRequestSchema, SyncResponseSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSync: t.procedure
    .input(SyncRequestSchema)
    .output(SyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
