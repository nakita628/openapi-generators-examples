import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRunRequestSchema, DeleteRunResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteRunRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteRun: t.procedure
    .input(DeleteRunRequestSchema)
    .output(DeleteRunResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
