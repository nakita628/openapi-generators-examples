import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDeviceUsageDataRequestSchema,
  DeleteDeviceUsageDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteDeviceUsageDataRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteDeviceUsageData: t.procedure
    .input(DeleteDeviceUsageDataRequestSchema)
    .output(DeleteDeviceUsageDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
