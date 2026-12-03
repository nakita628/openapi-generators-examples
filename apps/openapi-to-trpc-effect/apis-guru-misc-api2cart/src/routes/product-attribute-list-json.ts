import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseProductAttributeListSchema } from '../components'

const t = initTRPC.create()

export const productAttributeListJsonRouter = t.router({
  getProductAttributeListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String,
          attribute_id: Schema.optionalKey(Schema.String),
          variant_id: Schema.optionalKey(Schema.String),
          page_cursor: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          attribute_group_id: Schema.optionalKey(Schema.String),
          set_name: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('attribute_id'))),
          sort_direction: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('attribute_id,name')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseProductAttributeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
