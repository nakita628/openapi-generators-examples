import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWebhooksOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListWebhooksRouter = t.router({
  postXAmzTargetCodePipeline20150709ListWebhooks: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListWebhooksOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
