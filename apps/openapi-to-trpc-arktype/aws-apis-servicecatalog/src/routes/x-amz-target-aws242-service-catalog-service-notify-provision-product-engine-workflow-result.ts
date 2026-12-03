import { initTRPC, TRPCError } from '@trpc/server'
import {
  NotifyProvisionProductEngineWorkflowResultInputSchema,
  NotifyProvisionProductEngineWorkflowResultOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult: t.procedure
      .input(NotifyProvisionProductEngineWorkflowResultInputSchema)
      .output(NotifyProvisionProductEngineWorkflowResultOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
