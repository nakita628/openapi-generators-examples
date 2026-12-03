import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateModelPackageGroupInputSchema,
  CreateModelPackageGroupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelPackageGroupRouter = t.router({
  postXAmzTargetSageMakerCreateModelPackageGroup: t.procedure
    .input(CreateModelPackageGroupInputSchema)
    .output(CreateModelPackageGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
