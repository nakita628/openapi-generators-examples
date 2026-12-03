import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelPackageInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelPackageRouter = t.router({
  postXAmzTargetSageMakerDeleteModelPackage: t.procedure
    .input(DeleteModelPackageInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
