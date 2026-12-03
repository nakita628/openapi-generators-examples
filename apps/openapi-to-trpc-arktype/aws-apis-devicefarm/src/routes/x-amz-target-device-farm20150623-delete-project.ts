import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProjectRequestSchema, DeleteProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteProject: t.procedure
    .input(DeleteProjectRequestSchema)
    .output(DeleteProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
