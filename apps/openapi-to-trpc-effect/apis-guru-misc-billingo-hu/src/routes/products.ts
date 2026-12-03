import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CurrencySchema, ProductListSchema, ProductSchema, VatSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(Schema.toStandardSchemaV1(ProductSchema))
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comment: Schema.optionalKey(Schema.String),
          currency: CurrencySchema,
          general_ledger_number: Schema.optionalKey(Schema.String),
          general_ledger_taxcode: Schema.optionalKey(Schema.String),
          name: Schema.String,
          net_unit_price: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          unit: Schema.String,
          vat: VatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProductsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
