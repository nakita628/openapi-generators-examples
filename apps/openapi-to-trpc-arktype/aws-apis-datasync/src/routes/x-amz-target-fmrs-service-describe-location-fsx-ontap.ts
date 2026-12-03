import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLocationFsxOntapRequestSchema,
  DescribeLocationFsxOntapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationFsxOntapRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationFsxOntap: t.procedure
    .input(DescribeLocationFsxOntapRequestSchema)
    .output(DescribeLocationFsxOntapResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
