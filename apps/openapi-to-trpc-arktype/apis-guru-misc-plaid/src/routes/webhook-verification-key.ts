import { initTRPC, TRPCError } from '@trpc/server'
import {
  WebhookVerificationKeyGetRequestSchema,
  WebhookVerificationKeyGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const webhookVerificationKeyRouter = t.router({
  postWebhookVerificationKeyGet: t.procedure
    .input(WebhookVerificationKeyGetRequestSchema)
    .output(WebhookVerificationKeyGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
