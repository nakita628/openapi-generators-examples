import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CartSchema } from '../components'

const t = initTRPC.create()

export const cartInfoJsonRouter = t.router({
  getCartInfoJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('store_name,store_url,db_prefix')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(CartSchema),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
