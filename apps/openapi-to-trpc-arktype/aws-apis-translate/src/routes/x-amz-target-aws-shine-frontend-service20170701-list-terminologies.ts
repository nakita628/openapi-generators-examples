import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTerminologiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListTerminologiesRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListTerminologies: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListTerminologiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
