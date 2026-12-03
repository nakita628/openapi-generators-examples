import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const getWebhookInfoRouter = t.router({
  postGetWebhookInfo: t.procedure
    .output(type({ ok: 'boolean', result: WebhookInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
