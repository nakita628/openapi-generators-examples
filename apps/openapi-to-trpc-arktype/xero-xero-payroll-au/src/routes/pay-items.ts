import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PayItemSchema, PayItemsSchema } from '../components'

const t = initTRPC.create()

export const PayItemsRouter = t.router({
  getPayItems: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'page?': 'number.integer' }))
    .output(PayItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayItems: t.procedure
    .input(PayItemSchema)
    .output(PayItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
