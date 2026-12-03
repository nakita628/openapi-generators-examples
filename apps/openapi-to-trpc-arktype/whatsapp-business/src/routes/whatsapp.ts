import { initTRPC, TRPCError } from '@trpc/server'
import { WebhookPayloadSchema } from '../components'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  postWhatsappWebhooks: t.procedure.input(WebhookPayloadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
