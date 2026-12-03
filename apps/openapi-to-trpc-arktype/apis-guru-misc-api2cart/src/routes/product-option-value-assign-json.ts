import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productOptionValueAssignJsonRouter = t.router({
  postProductOptionValueAssignJson: t.procedure
    .input(
      type({
        product_option_id: 'number.integer',
        option_value_id: 'number.integer',
        'clear_cache?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'product_option_value_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
