import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const accountCartListJsonRouter = t.router({
  getAccountCartListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('force_all'))),
          exclude: Schema.optionalKey(Schema.String),
          request_from_date: Schema.optionalKey(Schema.String),
          request_to_date: Schema.optionalKey(Schema.String),
          store_url: Schema.optionalKey(Schema.String),
          store_key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              carts: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    cart_id: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                    store_key: Schema.optionalKey(Schema.String),
                    total_calls: Schema.optionalKey(Schema.String),
                    url: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              carts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
