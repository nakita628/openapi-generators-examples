import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProjectRequestSchema, CreateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419CreateProjectRouter = t.router({
  postXAmzTargetCodeStar20170419CreateProject: t.procedure
    .input(CreateProjectRequestSchema)
    .output(CreateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
