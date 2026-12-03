import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductVariantPriceAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantPriceAddJsonRouter = t.router({
  postProductVariantPriceAddJson: t.procedure
    .input(ProductVariantPriceAddSchema)
    .output(
      type({
        'result?': type({ 'status?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
