import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productVariantCountJsonRouter = t.router({
  getProductVariantCountJson: t.procedure
    .input(
      type({
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'category_id?': 'string',
        product_id: 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'variants_count?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
