import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductTaxAddSchema } from '../components'

const t = initTRPC.create()

export const productTaxAddJsonRouter = t.router({
  postProductTaxAddJson: t.procedure
    .input(ProductTaxAddSchema)
    .output(
      type({
        'result?': type({ 'tax_class_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
