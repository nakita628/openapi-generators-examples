import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeServiceErrorsRequestSchema,
  DescribeServiceErrorsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeServiceErrorsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeServiceErrors: t.procedure
    .input(DescribeServiceErrorsRequestSchema)
    .output(DescribeServiceErrorsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
