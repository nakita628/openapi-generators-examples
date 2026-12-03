import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MediaSyncBodySchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  postMediaSync: t.procedure
    .input(MediaSyncBodySchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaSyncCurrent: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaSyncStatusJobId: t.procedure
    .input(type({ job_id: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
