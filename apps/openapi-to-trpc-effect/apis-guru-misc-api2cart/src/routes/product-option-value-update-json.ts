import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const productOptionValueUpdateJsonRouter = t.router({
  putProductOptionValueUpdateJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String,
          option_id: Schema.String,
          option_value_id: Schema.Number.check(Schema.isInt()),
          option_value: Schema.String,
          price: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
