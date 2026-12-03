import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductAddSchema } from '../components'

const t = initTRPC.create()

export const productAddJsonRouter = t.router({
  postProductAddJson: t.procedure
    .input(ProductAddSchema)
    .output(
      type({
        'result?': type({ 'product_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
