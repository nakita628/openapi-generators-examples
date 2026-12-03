import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const webhookUpdateJsonRouter = t.router({
  putWebhookUpdateJson: t.procedure
    .input(
      type({
        id: 'string',
        'callback?': 'string',
        'label?': 'string',
        'fields?': 'string',
        'active?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'updated?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
