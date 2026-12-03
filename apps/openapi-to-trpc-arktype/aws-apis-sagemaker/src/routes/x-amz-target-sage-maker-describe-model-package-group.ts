import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeModelPackageGroupInputSchema,
  DescribeModelPackageGroupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelPackageGroupRouter = t.router({
  postXAmzTargetSageMakerDescribeModelPackageGroup: t.procedure
    .input(DescribeModelPackageGroupInputSchema)
    .output(DescribeModelPackageGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
