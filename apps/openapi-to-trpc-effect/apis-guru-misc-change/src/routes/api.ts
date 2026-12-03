import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1DonationsCarbonCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin_address: Schema.optionalKey(Schema.Number),
          destination_address: Schema.optionalKey(Schema.Number),
          distance_mi: Schema.optionalKey(Schema.Number),
          weight_lb: Schema.Number,
          transportation_method: Schema.optionalKey(
            Schema.Literals(['air', 'truck', 'rail', 'sea']),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsCarbonStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.Number) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DonationsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.String,
          nonprofit_id: Schema.String,
          funding_source: Schema.Literals(['merchant', 'customer']),
          zip_code: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsCryptoCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number),
          currency: Schema.Literals(['eth', 'btc']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsIndex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ page: Schema.optionalKey(Schema.Number) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsShow: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NonprofitsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NonprofitsShow: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
