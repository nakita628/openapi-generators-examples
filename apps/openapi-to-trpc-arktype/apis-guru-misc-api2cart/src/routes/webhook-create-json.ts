import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const webhookCreateJsonRouter = t.router({
  postWebhookCreateJson: t.procedure
    .input(
      type({
        entity: 'string',
        action: 'string',
        'callback?': 'string',
        'label?': 'string',
        'fields?': 'string',
        'active?': 'boolean',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
