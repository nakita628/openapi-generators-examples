import { initTRPC, TRPCError } from '@trpc/server'
import { WebhookTestEntitySchema } from '../components'

const t = initTRPC.create()

export const webhookTestsRouter = t.router({
  postWebhookTests: t.procedure.output(WebhookTestEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
