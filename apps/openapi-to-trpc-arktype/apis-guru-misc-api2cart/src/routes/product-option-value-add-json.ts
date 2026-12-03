import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productOptionValueAddJsonRouter = t.router({
  postProductOptionValueAddJson: t.procedure
    .input(
      type({
        product_id: 'string',
        option_id: 'string',
        option_value: 'string',
        'sort_order?': 'number.integer',
        'clear_cache?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'option_value_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
