import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductPriceAddSchema } from '../components'

const t = initTRPC.create()

export const productPriceAddJsonRouter = t.router({
  postProductPriceAddJson: t.procedure
    .input(ProductPriceAddSchema)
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
