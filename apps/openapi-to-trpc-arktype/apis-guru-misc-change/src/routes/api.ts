import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1DonationsCarbonCalculate: t.procedure
    .input(
      type({
        'origin_address?': 'number',
        'destination_address?': 'number',
        'distance_mi?': 'number',
        weight_lb: 'number',
        'transportation_method?': "'air' | 'truck' | 'rail' | 'sea'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsCarbonStats: t.procedure.input(type({ 'id?': 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DonationsCreate: t.procedure
    .input(
      type({
        amount: 'string',
        nonprofit_id: 'string',
        funding_source: "'merchant' | 'customer'",
        'zip_code?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsCryptoCalculate: t.procedure
    .input(type({ 'count?': 'number', currency: "'eth' | 'btc'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsIndex: t.procedure.input(type({ 'page?': 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DonationsShow: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1NonprofitsList: t.procedure
    .input(type({ 'name?': 'string', 'page?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NonprofitsShow: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
