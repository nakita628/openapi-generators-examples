import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const webhookEventsJsonRouter = t.router({
  getWebhookEventsJson: t.procedure
    .output(
      type({
        'result?': type({
          'events?': type(
            type({ 'action?': 'string', 'entity?': 'string', 'webhook_name?': 'string' }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
