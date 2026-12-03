import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCustomerListSchema } from '../components'

const t = initTRPC.create()

export const customerListJsonRouter = t.router({
  getCustomerListJson: t.procedure
    .input(
      type({
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'group_id?': 'string',
        'store_id?': 'string',
        'customer_list_id?': 'string',
        'avail?': 'boolean',
      }),
    )
    .output(ModelResponseCustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
