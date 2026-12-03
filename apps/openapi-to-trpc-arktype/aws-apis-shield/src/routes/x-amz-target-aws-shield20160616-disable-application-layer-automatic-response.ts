import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisableApplicationLayerAutomaticResponseRequestSchema,
  DisableApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseRouter = t.router({
  postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse: t.procedure
    .input(DisableApplicationLayerAutomaticResponseRequestSchema)
    .output(DisableApplicationLayerAutomaticResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
