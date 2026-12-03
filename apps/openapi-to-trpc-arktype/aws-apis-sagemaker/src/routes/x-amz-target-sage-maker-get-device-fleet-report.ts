import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDeviceFleetReportRequestSchema,
  GetDeviceFleetReportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetDeviceFleetReportRouter = t.router({
  postXAmzTargetSageMakerGetDeviceFleetReport: t.procedure
    .input(GetDeviceFleetReportRequestSchema)
    .output(GetDeviceFleetReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
