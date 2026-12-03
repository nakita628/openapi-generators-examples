import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProjectRequestSchema, CreateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateProject: t.procedure
    .input(CreateProjectRequestSchema)
    .output(CreateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
