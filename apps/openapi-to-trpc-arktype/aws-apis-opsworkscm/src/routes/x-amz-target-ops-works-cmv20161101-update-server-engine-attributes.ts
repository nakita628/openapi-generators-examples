import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateServerEngineAttributesRequestSchema,
  UpdateServerEngineAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributes: t.procedure
    .input(UpdateServerEngineAttributesRequestSchema)
    .output(UpdateServerEngineAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
