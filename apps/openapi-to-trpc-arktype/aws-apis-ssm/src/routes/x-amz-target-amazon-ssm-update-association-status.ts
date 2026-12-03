import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAssociationStatusRequestSchema,
  UpdateAssociationStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateAssociationStatusRouter = t.router({
  postXAmzTargetAmazonSSMUpdateAssociationStatus: t.procedure
    .input(UpdateAssociationStatusRequestSchema)
    .output(UpdateAssociationStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
