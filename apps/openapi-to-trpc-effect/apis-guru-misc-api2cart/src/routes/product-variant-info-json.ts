import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productVariantInfoJsonRouter = t.router({
  getProductVariantInfoJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,name,description,price')),
          ),
          exclude: Schema.optionalKey(Schema.String),
          id: Schema.String,
          store_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(ProductSchema),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
