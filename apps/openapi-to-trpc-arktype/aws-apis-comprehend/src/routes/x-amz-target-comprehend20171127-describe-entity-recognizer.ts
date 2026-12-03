import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEntityRecognizerRequestSchema,
  DescribeEntityRecognizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeEntityRecognizerRouter = t.router({
  postXAmzTargetComprehend20171127DescribeEntityRecognizer: t.procedure
    .input(DescribeEntityRecognizerRequestSchema)
    .output(DescribeEntityRecognizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
