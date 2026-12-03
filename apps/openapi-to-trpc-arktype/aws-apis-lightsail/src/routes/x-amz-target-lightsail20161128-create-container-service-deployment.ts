import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateContainerServiceDeploymentRequestSchema,
  CreateContainerServiceDeploymentResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateContainerServiceDeploymentRouter = t.router({
  postXAmzTargetLightsail20161128CreateContainerServiceDeployment: t.procedure
    .input(CreateContainerServiceDeploymentRequestSchema)
    .output(CreateContainerServiceDeploymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
