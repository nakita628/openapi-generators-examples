import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const cartConfigJsonRouter = t.router({
  getCartConfigJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('store_name,store_url,db_prefix')),
          ),
          exclude: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              db_prefix: Schema.optionalKey(Schema.String),
              store_name: Schema.optionalKey(Schema.String),
              store_url: Schema.optionalKey(Schema.String),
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
