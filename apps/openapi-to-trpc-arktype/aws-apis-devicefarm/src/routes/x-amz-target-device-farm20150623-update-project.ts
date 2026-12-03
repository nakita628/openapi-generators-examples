import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateProjectRequestSchema, UpdateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateProject: t.procedure
    .input(UpdateProjectRequestSchema)
    .output(UpdateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
