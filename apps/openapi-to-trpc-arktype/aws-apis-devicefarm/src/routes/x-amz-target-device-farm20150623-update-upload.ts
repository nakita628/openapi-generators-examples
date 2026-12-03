import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateUploadRequestSchema, UpdateUploadResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateUploadRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateUpload: t.procedure
    .input(UpdateUploadRequestSchema)
    .output(UpdateUploadResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
