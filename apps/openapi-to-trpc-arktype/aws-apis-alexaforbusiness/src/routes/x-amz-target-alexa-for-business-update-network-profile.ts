import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateNetworkProfileRequestSchema,
  UpdateNetworkProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateNetworkProfile: t.procedure
    .input(UpdateNetworkProfileRequestSchema)
    .output(UpdateNetworkProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
