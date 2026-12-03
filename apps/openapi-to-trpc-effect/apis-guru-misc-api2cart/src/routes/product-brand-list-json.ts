import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BrandSchema } from '../components'

const t = initTRPC.create()

export const productBrandListJsonRouter = t.router({
  getProductBrandListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,name,short_description,active,url')),
          ),
          brand_ids: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          created_from: Schema.optionalKey(Schema.String),
          created_to: Schema.optionalKey(Schema.String),
          modified_from: Schema.optionalKey(Schema.String),
          modified_to: Schema.optionalKey(Schema.String),
          response_fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ product: Schema.optionalKey(Schema.Array(BrandSchema)) }),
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
