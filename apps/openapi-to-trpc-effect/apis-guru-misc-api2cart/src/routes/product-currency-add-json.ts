import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const productCurrencyAddJsonRouter = t.router({
  postProductCurrencyAddJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iso3: Schema.String,
          rate: Schema.Number,
          name: Schema.optionalKey(Schema.String),
          avail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          symbol_left: Schema.optionalKey(Schema.String),
          symbol_right: Schema.optionalKey(Schema.String),
          default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ currency_id: Schema.optionalKey(Schema.String) }),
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
