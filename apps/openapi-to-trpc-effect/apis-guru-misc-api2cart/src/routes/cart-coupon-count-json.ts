import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const cartCouponCountJsonRouter = t.router({
  getCartCouponCountJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          store_id: Schema.optionalKey(Schema.String),
          date_start_from: Schema.optionalKey(Schema.String),
          date_start_to: Schema.optionalKey(Schema.String),
          date_end_from: Schema.optionalKey(Schema.String),
          date_end_to: Schema.optionalKey(Schema.String),
          avail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ coupons_count: Schema.optionalKey(Schema.String) }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
