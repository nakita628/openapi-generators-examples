import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ProductReviewSchema } from '../components'

const t = initTRPC.create()

export const productReviewListJsonRouter = t.router({
  getProductReviewListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          product_id: Schema.String,
          ids: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
              ),
            ),
          ),
          exclude: Schema.optionalKey(Schema.String),
          response_fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              reviews: Schema.optionalKey(Schema.Array(ProductReviewSchema)),
              total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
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
