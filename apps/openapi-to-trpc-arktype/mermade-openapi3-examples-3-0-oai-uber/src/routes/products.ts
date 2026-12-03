import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductListSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(type({ latitude: 'number', longitude: 'number' }))
    .output(ProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
