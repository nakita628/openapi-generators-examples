import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopTrainingEntityRecognizerRequestSchema,
  StopTrainingEntityRecognizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopTrainingEntityRecognizerRouter = t.router({
  postXAmzTargetComprehend20171127StopTrainingEntityRecognizer: t.procedure
    .input(StopTrainingEntityRecognizerRequestSchema)
    .output(StopTrainingEntityRecognizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
