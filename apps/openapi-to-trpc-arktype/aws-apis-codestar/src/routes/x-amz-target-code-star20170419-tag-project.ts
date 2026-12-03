import { initTRPC, TRPCError } from '@trpc/server'
import { TagProjectRequestSchema, TagProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419TagProjectRouter = t.router({
  postXAmzTargetCodeStar20170419TagProject: t.procedure
    .input(TagProjectRequestSchema)
    .output(TagProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
