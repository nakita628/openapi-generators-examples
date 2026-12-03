import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const productUpdateJsonRouter = t.router({
  putProductUpdateJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          model: Schema.optionalKey(Schema.String),
          old_price: Schema.optionalKey(Schema.Number),
          price: Schema.optionalKey(Schema.Number),
          special_price: Schema.optionalKey(Schema.Number),
          sprice_create: Schema.optionalKey(Schema.String),
          sprice_expire: Schema.optionalKey(Schema.String),
          cost_price: Schema.optionalKey(Schema.Number),
          retail_price: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          weight: Schema.optionalKey(Schema.Number),
          increase_quantity: Schema.optionalKey(Schema.Number),
          reduce_quantity: Schema.optionalKey(Schema.Number),
          warehouse_id: Schema.optionalKey(Schema.String),
          reserve_quantity: Schema.optionalKey(Schema.Number),
          manage_stock: Schema.optionalKey(Schema.Boolean),
          backorder_status: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          sku: Schema.optionalKey(Schema.String),
          visible: Schema.optionalKey(Schema.String),
          manufacturer: Schema.optionalKey(Schema.String),
          manufacturer_id: Schema.optionalKey(Schema.String),
          categories_ids: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          short_description: Schema.optionalKey(Schema.String),
          meta_title: Schema.optionalKey(Schema.String),
          meta_keywords: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          in_stock: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(Schema.String),
          seo_url: Schema.optionalKey(Schema.String),
          report_request_id: Schema.optionalKey(Schema.String),
          disable_report_cache: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          reindex: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          tags: Schema.optionalKey(Schema.String),
          clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          gtin: Schema.optionalKey(Schema.String),
          taxable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          product_class: Schema.optionalKey(Schema.String),
          height: Schema.optionalKey(Schema.Number),
          length: Schema.optionalKey(Schema.Number),
          width: Schema.optionalKey(Schema.Number),
          harmonized_system_code: Schema.optionalKey(Schema.String),
          country_of_origin: Schema.optionalKey(Schema.String),
          search_keywords: Schema.optionalKey(Schema.String),
          barcode: Schema.optionalKey(Schema.String),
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
