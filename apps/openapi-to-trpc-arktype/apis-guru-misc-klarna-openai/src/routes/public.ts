import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductResponseSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicOpenaiV0Products: t.procedure
    .input(type({ q: 'string', 'size?': 'number.integer', 'budget?': 'number.integer' }))
    .output(ProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
