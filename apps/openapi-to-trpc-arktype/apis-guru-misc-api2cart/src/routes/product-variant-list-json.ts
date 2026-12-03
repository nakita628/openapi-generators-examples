import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productVariantListJsonRouter = t.router({
  getProductVariantListJson: t.procedure
    .input(
      type({
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'exclude?': 'string',
        'created_from?': 'string',
        'created_to?': 'string',
        'modified_from?': 'string',
        'modified_to?': 'string',
        'category_id?': 'string',
        'product_id?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'variant?': type(ProductSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
