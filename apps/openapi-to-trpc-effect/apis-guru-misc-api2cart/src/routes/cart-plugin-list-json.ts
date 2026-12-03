import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PluginListSchema } from '../components'

const t = initTRPC.create()

export const cartPluginListJsonRouter = t.router({
  getCartPluginListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          store_key: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              all_plugins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              plugins: Schema.optionalKey(Schema.Array(PluginListSchema)),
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
