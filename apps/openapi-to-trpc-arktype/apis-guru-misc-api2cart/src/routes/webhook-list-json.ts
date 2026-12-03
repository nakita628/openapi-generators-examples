import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhookListJsonRouter = t.router({
  getWebhookListJson: t.procedure
    .input(
      type({
        'params?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'entity?': 'string',
        'action?': 'string',
        'active?': 'boolean',
        'ids?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'webhook?': type(WebhookSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
