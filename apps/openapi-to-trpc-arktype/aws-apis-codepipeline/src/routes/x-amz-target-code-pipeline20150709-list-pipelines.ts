import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListPipelinesRouter = t.router({
  postXAmzTargetCodePipeline20150709ListPipelines: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListPipelinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
