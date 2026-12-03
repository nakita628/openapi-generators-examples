import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const productOptionValueAssignJsonRouter = t.router({
  postProductOptionValueAssignJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_option_id: Schema.Number.check(Schema.isInt()),
          option_value_id: Schema.Number.check(Schema.isInt()),
          clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ product_option_value_id: Schema.optionalKey(Schema.String) }),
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
