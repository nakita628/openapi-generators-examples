import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReservationIdSchema, TargetConfigurationRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionGetReservedInstancesExchangeQuoteRouter = t.router({
  getActionGetReservedInstancesExchangeQuote: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ReservedInstanceId: type(type(ReservationIdSchema).and('unknown')).array(),
        'TargetConfiguration?': type(type(TargetConfigurationRequestSchema).and('unknown')).array(),
        Action: "'GetReservedInstancesExchangeQuote'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetReservedInstancesExchangeQuote: t.procedure
    .input(type({ Action: "'GetReservedInstancesExchangeQuote'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
