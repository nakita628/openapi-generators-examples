import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductVariantImageAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantImageAddJsonRouter = t.router({
  postProductVariantImageAddJson: t.procedure
    .input(ProductVariantImageAddSchema)
    .output(
      type({
        'result?': type({ 'id?': 'string', 'image_path?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
