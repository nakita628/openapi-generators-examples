import { initTRPC, TRPCError } from '@trpc/server'
import { WebhookV1Schema } from '../components'

const t = initTRPC.create()

export const webhookRouter = t.router({
  getWebhook: t.procedure.output(WebhookV1Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhook: t.procedure.input(WebhookV1Schema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhook: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
