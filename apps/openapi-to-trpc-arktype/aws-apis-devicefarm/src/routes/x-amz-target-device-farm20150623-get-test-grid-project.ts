import { initTRPC, TRPCError } from '@trpc/server'
import { GetTestGridProjectRequestSchema, GetTestGridProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetTestGridProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetTestGridProject: t.procedure
    .input(GetTestGridProjectRequestSchema)
    .output(GetTestGridProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
