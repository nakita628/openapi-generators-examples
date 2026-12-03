import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  HeavyEquipmentsListingSchema,
  ListingExtraAttributesSchema,
  ListingMediaSchema,
  ListingSchema,
  MotorcycleListingSchema,
  RVListingSchema,
} from '../components'

const t = initTRPC.create()

export const listingRouter = t.router({
  getListingCarAuctionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.String,
          include_relevant_links: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarAuctionIdExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingExtraAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarAuctionIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.String,
          include_relevant_links: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboIdExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingExtraAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkIdExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingExtraAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.String,
          include_relevant_links: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarIdExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingExtraAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HeavyEquipmentsListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentIdExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingExtraAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MotorcycleListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleIdExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingExtraAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RVListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkIdExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingExtraAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RVListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvIdExtra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingExtraAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingMediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
