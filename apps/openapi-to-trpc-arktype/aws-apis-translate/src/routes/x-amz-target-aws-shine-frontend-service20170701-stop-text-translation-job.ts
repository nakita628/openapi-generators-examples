import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopTextTranslationJobRequestSchema,
  StopTextTranslationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701StopTextTranslationJobRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701StopTextTranslationJob: t.procedure
    .input(StopTextTranslationJobRequestSchema)
    .output(StopTextTranslationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
