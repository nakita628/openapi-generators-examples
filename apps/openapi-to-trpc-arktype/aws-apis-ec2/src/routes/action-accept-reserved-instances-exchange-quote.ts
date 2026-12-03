import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReservationIdSchema, TargetConfigurationRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionAcceptReservedInstancesExchangeQuoteRouter = t.router({
  getActionAcceptReservedInstancesExchangeQuote: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ReservedInstanceId: type(type(ReservationIdSchema).and('unknown')).array(),
        'TargetConfiguration?': type(type(TargetConfigurationRequestSchema).and('unknown')).array(),
        Action: "'AcceptReservedInstancesExchangeQuote'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptReservedInstancesExchangeQuote: t.procedure
    .input(type({ Action: "'AcceptReservedInstancesExchangeQuote'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
