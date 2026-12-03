import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteTLSInspectionConfigurationRequestSchema,
  DeleteTLSInspectionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfiguration: t.procedure
    .input(DeleteTLSInspectionConfigurationRequestSchema)
    .output(DeleteTLSInspectionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
