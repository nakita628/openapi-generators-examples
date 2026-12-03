import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EarningsOrderObjectSchema, EarningsOrdersSchema } from '../components'

const t = initTRPC.create()

export const EarningsOrdersRouter = t.router({
  getEarningsOrders: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(EarningsOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEarningsOrdersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(EarningsOrderObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
