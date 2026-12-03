import { initTRPC, TRPCError } from '@trpc/server'
import {
  RestoreTableToPointInTimeInputSchema,
  RestoreTableToPointInTimeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810RestoreTableToPointInTimeRouter = t.router({
  postXAmzTargetDynamoDB20120810RestoreTableToPointInTime: t.procedure
    .input(RestoreTableToPointInTimeInputSchema)
    .output(RestoreTableToPointInTimeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
