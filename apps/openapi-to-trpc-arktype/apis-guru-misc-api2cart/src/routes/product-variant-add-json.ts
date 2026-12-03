import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductVariantAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantAddJsonRouter = t.router({
  postProductVariantAddJson: t.procedure
    .input(ProductVariantAddSchema)
    .output(
      type({
        'result?': type({ 'product_variant_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
