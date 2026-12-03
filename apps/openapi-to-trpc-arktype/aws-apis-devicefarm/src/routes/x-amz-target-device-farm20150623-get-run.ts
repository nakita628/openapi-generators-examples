import { initTRPC, TRPCError } from '@trpc/server'
import { GetRunRequestSchema, GetRunResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetRunRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetRun: t.procedure
    .input(GetRunRequestSchema)
    .output(GetRunResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
