import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLogPatternRequestSchema, DescribeLogPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeLogPatternRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeLogPattern: t.procedure
    .input(DescribeLogPatternRequestSchema)
    .output(DescribeLogPatternResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
