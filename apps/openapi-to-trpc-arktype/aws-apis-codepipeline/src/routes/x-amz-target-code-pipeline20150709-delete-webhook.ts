import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWebhookInputSchema, DeleteWebhookOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709DeleteWebhookRouter = t.router({
  postXAmzTargetCodePipeline20150709DeleteWebhook: t.procedure
    .input(DeleteWebhookInputSchema)
    .output(DeleteWebhookOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
