import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartContentModerationRequestSchema,
  StartContentModerationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartContentModerationRouter = t.router({
  postXAmzTargetRekognitionServiceStartContentModeration: t.procedure
    .input(StartContentModerationRequestSchema)
    .output(StartContentModerationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
