import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EcommerceCustomersFilterSchema,
  EcommerceOrdersFilterSchema,
  GetEcommerceCustomerResponseSchema,
  GetEcommerceCustomersResponseSchema,
  GetEcommerceOrderResponseSchema,
  GetEcommerceOrdersResponseSchema,
  GetProductResponseSchema,
  GetProductsResponseSchema,
  GetStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ecommerceRouter = t.router({
  getEcommerceCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(EcommerceCustomersFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEcommerceCustomersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEcommerceCustomerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(EcommerceOrdersFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEcommerceOrdersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEcommerceOrderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProductsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProductResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStoreResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
