import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetClassifiersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetClassifiersRouter = t.router({
  postXAmzTargetAWSGlueGetClassifiers: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(GetClassifiersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
