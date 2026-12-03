import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLocationS3RequestSchema, DescribeLocationS3ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationS3Router = t.router({
  postXAmzTargetFmrsServiceDescribeLocationS3: t.procedure
    .input(DescribeLocationS3RequestSchema)
    .output(DescribeLocationS3ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
