import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateFaceLivenessSessionRequestSchema,
  CreateFaceLivenessSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateFaceLivenessSessionRouter = t.router({
  postXAmzTargetRekognitionServiceCreateFaceLivenessSession: t.procedure
    .input(CreateFaceLivenessSessionRequestSchema)
    .output(CreateFaceLivenessSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
