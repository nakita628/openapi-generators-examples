import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductVariantPriceUpdateSchema } from '../components'

const t = initTRPC.create()

export const productVariantPriceUpdateJsonRouter = t.router({
  putProductVariantPriceUpdateJson: t.procedure
    .input(ProductVariantPriceUpdateSchema)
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
