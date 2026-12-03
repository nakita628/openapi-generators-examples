import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateContinuousBackupsInputSchema,
  UpdateContinuousBackupsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateContinuousBackupsRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateContinuousBackups: t.procedure
    .input(UpdateContinuousBackupsInputSchema)
    .output(UpdateContinuousBackupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
