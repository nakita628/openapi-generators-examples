import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductPriceUpdateSchema } from '../components'

const t = initTRPC.create()

export const productPriceUpdateJsonRouter = t.router({
  putProductPriceUpdateJson: t.procedure
    .input(ProductPriceUpdateSchema)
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
