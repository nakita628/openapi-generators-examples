import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const basketItemAddJsonRouter = t.router({
  postBasketItemAddJson: t.procedure
    .input(
      type({
        customer_id: 'string',
        product_id: 'string',
        'variant_id?': 'string',
        'quantity?': 'number',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'added?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
