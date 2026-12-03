import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateNetworkProfileRequestSchema,
  CreateNetworkProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateNetworkProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateNetworkProfile: t.procedure
    .input(CreateNetworkProfileRequestSchema)
    .output(CreateNetworkProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
