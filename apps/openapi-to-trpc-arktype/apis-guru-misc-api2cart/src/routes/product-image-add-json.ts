import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductImageAddSchema } from '../components'

const t = initTRPC.create()

export const productImageAddJsonRouter = t.router({
  postProductImageAddJson: t.procedure
    .input(ProductImageAddSchema)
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
