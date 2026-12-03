import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ratingRouter = t.router({
  getRatingProductId: t.procedure
    .input(type({ productId: 'string' }))
    .output(
      type({
        'average?': type('number').describe('Avarage rating of the product.'),
        'totalCount?': type('number').describe('Total amount of ranting of the product.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
