import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const webhookCountJsonRouter = t.router({
  getWebhookCountJson: t.procedure
    .input(type({ 'entity?': 'string', 'action?': 'string', 'active?': 'boolean' }))
    .output(
      type({
        'result?': type({ 'webhook_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
