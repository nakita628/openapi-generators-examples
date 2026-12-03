import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productOptionValueUpdateJsonRouter = t.router({
  putProductOptionValueUpdateJson: t.procedure
    .input(
      type({
        product_id: 'string',
        option_id: 'string',
        option_value_id: 'number.integer',
        option_value: 'string',
        'price?': 'number',
        'quantity?': 'number',
        'clear_cache?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
