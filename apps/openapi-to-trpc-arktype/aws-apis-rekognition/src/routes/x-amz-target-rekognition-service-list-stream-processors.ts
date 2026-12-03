import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStreamProcessorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListStreamProcessorsRouter = t.router({
  postXAmzTargetRekognitionServiceListStreamProcessors: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListStreamProcessorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
