import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportTableToPointInTimeInputSchema,
  ExportTableToPointInTimeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ExportTableToPointInTimeRouter = t.router({
  postXAmzTargetDynamoDB20120810ExportTableToPointInTime: t.procedure
    .input(ExportTableToPointInTimeInputSchema)
    .output(ExportTableToPointInTimeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
