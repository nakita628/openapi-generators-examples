import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GetCategoriesResponseSchema,
  GetCategoryResponseSchema,
  GetCollectionResponseSchema,
  GetCollectionsResponseSchema,
  GetEcosystemResponseSchema,
  GetListingResponseSchema,
  GetListingsResponseSchema,
  GetProductResponseSchema,
  GetProductsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ecosystemsRouter = t.router({
  getEcosystemsEcosystemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetEcosystemResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecosystem_id: Schema.String,
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GetCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategoriesIdListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecosystem_id: Schema.String,
          id: Schema.String,
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecosystem_id: Schema.String,
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCollectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GetCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollectionsIdListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecosystem_id: Schema.String,
          id: Schema.String,
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecosystem_id: Schema.String,
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          external_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdListingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GetListingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProducts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetProductsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GetProductResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProductsIdListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecosystem_id: Schema.String,
          id: Schema.String,
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetListingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
