import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ModelResponseProductListSchema } from '../components'

const t = initTRPC.create()

export const productListJsonRouter = t.router({
  getProductListJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_cursor: Schema.optionalKey(Schema.String),
          start: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          count: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          params: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('id,name,description,price,categories_ids')),
          ),
          response_fields: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          category_id: Schema.optionalKey(Schema.String),
          created_from: Schema.optionalKey(Schema.String),
          created_to: Schema.optionalKey(Schema.String),
          modified_from: Schema.optionalKey(Schema.String),
          modified_to: Schema.optionalKey(Schema.String),
          avail_view: Schema.optionalKey(Schema.Boolean),
          avail_sale: Schema.optionalKey(Schema.Boolean),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          currency_id: Schema.optionalKey(Schema.String),
          product_ids: Schema.optionalKey(Schema.String),
          since_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          report_request_id: Schema.optionalKey(Schema.String),
          disable_report_cache: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id'))),
          sort_direction: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))),
          sku: Schema.optionalKey(Schema.String),
          disable_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          brand_name: Schema.optionalKey(Schema.String),
          product_attributes: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelResponseProductListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
