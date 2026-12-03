import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubscriberSchema } from '../components'

const t = initTRPC.create()

export const subscriberListJsonRouter = t.router({
  getSubscriberListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'subscribed?': 'boolean',
        'store_id?': 'string',
        'email?': 'string',
        'params?': 'string',
        'exclude?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'page_cursor?': 'string',
        'response_fields?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({
          'subscribers?': type(SubscriberSchema).array(),
          'total_count?': 'number.integer',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
