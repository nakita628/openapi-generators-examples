import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const customerCountJsonRouter = t.router({
  getCustomerCountJson: t.procedure
    .input(
      type({
        'group_id?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'store_id?': 'string',
        'customer_list_id?': 'string',
        'avail?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'customers_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
