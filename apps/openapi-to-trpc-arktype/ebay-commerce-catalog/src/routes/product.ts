import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productRouter = t.router({
  getProductEpid: t.procedure
    .input(type({ epid: 'string' }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
