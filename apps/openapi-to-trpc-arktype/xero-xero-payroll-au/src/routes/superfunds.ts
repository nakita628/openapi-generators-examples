import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SuperFundSchema, SuperFundsSchema } from '../components'

const t = initTRPC.create()

export const SuperfundsRouter = t.router({
  getSuperfunds: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'page?': 'number.integer' }))
    .output(SuperFundsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperfunds: t.procedure
    .input(type(SuperFundSchema).array())
    .output(SuperFundsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuperfundsSuperFundID: t.procedure
    .input(type({ SuperFundID: 'string.uuid' }))
    .output(SuperFundsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperfundsSuperFundID: t.procedure
    .input(type({ SuperFundID: 'string.uuid', body: type(SuperFundSchema).array() }))
    .output(SuperFundsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
