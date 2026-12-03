import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productOptionAssignJsonRouter = t.router({
  postProductOptionAssignJson: t.procedure
    .input(
      type({
        product_id: 'string',
        option_id: 'string',
        'required?': 'boolean',
        'sort_order?': 'number.integer',
        'option_values?': 'string',
        'clear_cache?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'product_option_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
