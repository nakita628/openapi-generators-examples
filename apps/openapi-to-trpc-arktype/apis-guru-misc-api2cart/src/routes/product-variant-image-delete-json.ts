import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productVariantImageDeleteJsonRouter = t.router({
  deleteProductVariantImageDeleteJson: t.procedure
    .input(
      type({
        product_id: 'string',
        product_variant_id: 'number.integer',
        id: 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
