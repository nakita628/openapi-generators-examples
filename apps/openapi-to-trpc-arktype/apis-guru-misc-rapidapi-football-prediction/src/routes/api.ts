import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2ListFederations: t.procedure.output(type({ 'data?': 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2ListMarkets: t.procedure
    .output(
      type({ 'data?': type({ 'all?': 'string[]', 'allowed_for_your_subscription?': 'string[]' }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PerformanceStats: t.procedure
    .output(
      type({
        'data?': type({
          'accuracy?': type({
            'last_14_days?': 'number',
            'last_30_days?': 'number',
            'last_7_days?': 'number',
            'yesterday?': 'number',
          }),
          'details?': type({
            'last_14_days?': type({
              'lost?': 'number.integer',
              'pending?': 'number.integer',
              'postponed?': 'number.integer',
              'total?': 'number.integer',
              'won?': 'number.integer',
            }),
            'last_30_days?': type({
              'lost?': 'number.integer',
              'pending?': 'number.integer',
              'postponed?': 'number.integer',
              'total?': 'number.integer',
              'won?': 'number.integer',
            }),
            'last_7_days?': type({
              'lost?': 'number.integer',
              'pending?': 'number.integer',
              'postponed?': 'number.integer',
              'total?': 'number.integer',
              'won?': 'number.integer',
            }),
            'yesterday?': type({
              'lost?': 'number.integer',
              'pending?': 'number.integer',
              'postponed?': 'number.integer',
              'total?': 'number.integer',
              'won?': 'number.integer',
            }),
          }),
          'market?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Predictions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PredictionsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': type(type({})).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
