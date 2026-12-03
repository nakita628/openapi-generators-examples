import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseOrderAbandonedListSchema } from '../components'

const t = initTRPC.create()

export const orderAbandonedListJsonRouter = t.router({
  getOrderAbandonedListJson: t.procedure
    .input(
      type({
        'customer_id?': 'string',
        'customer_email?': 'string',
        'created_to?': 'string',
        'created_from?': 'string',
        'modified_to?': 'string',
        'modified_from?': 'string',
        'skip_empty_email?': 'boolean',
        'store_id?': 'string',
        'page_cursor?': 'string',
        'count?': 'number.integer',
        'start?': 'number.integer',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(ModelResponseOrderAbandonedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
