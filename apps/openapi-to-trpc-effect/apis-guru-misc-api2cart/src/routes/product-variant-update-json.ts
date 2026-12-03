import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const productVariantUpdateJsonRouter = t.router({
  putProductVariantUpdateJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          store_id: Schema.optionalKey(Schema.String),
          id: Schema.String,
          product_id: Schema.String,
          warehouse_id: Schema.optionalKey(Schema.String),
          reserve_quantity: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          increase_quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          reduce_quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          price: Schema.optionalKey(Schema.Number),
          special_price: Schema.optionalKey(Schema.Number),
          retail_price: Schema.optionalKey(Schema.Number),
          old_price: Schema.optionalKey(Schema.Number),
          cost_price: Schema.optionalKey(Schema.Number),
          sprice_create: Schema.optionalKey(Schema.String),
          sprice_expire: Schema.optionalKey(Schema.String),
          manage_stock: Schema.optionalKey(Schema.Boolean),
          in_stock: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          sku: Schema.optionalKey(Schema.String),
          meta_title: Schema.optionalKey(Schema.String),
          meta_description: Schema.optionalKey(Schema.String),
          meta_keywords: Schema.optionalKey(Schema.String),
          short_description: Schema.optionalKey(Schema.String),
          visible: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          backorder_status: Schema.optionalKey(Schema.String),
          weight: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          barcode: Schema.optionalKey(Schema.String),
          reindex: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          taxable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          options: Schema.optionalKey(Schema.Array(Schema.String)),
          harmonized_system_code: Schema.optionalKey(Schema.String),
          country_of_origin: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number),
          height: Schema.optionalKey(Schema.Number),
          length: Schema.optionalKey(Schema.Number),
          gtin: Schema.optionalKey(Schema.String),
          clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          lang_id: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          available_for_sale: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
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
