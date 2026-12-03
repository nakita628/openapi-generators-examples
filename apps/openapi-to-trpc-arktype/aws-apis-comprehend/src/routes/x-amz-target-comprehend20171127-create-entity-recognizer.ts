import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateEntityRecognizerRequestSchema,
  CreateEntityRecognizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateEntityRecognizerRouter = t.router({
  postXAmzTargetComprehend20171127CreateEntityRecognizer: t.procedure
    .input(CreateEntityRecognizerRequestSchema)
    .output(CreateEntityRecognizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
