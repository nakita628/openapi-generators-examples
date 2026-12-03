import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseCartCouponListSchema } from '../components'

const t = initTRPC.create()

export const cartCouponListJsonRouter = t.router({
  getCartCouponListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_cursor: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          coupons_ids: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          date_start_from: Schema.optionalKey(Schema.String),
          date_start_to: Schema.optionalKey(Schema.String),
          date_end_from: Schema.optionalKey(Schema.String),
          date_end_to: Schema.optionalKey(Schema.String),
          avail: Schema.optionalKey(Schema.Boolean),
          lang_id: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,code,name,description')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseCartCouponListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
