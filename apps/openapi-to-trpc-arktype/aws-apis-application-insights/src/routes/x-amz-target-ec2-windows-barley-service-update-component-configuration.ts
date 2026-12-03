import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateComponentConfigurationRequestSchema,
  UpdateComponentConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfiguration: t.procedure
    .input(UpdateComponentConfigurationRequestSchema)
    .output(UpdateComponentConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
