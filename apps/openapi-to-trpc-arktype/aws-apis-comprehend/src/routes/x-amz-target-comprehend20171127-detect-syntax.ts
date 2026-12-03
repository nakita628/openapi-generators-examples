import { initTRPC, TRPCError } from '@trpc/server'
import { DetectSyntaxRequestSchema, DetectSyntaxResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectSyntaxRouter = t.router({
  postXAmzTargetComprehend20171127DetectSyntax: t.procedure
    .input(DetectSyntaxRequestSchema)
    .output(DetectSyntaxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
