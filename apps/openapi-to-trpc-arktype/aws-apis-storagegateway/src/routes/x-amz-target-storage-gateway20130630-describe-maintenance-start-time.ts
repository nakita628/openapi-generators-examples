import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeMaintenanceStartTimeInputSchema,
  DescribeMaintenanceStartTimeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTime: t.procedure
    .input(DescribeMaintenanceStartTimeInputSchema)
    .output(DescribeMaintenanceStartTimeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
