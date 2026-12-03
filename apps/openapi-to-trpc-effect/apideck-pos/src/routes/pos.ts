import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActiveSchema,
  AddressSchema,
  AvailableSchema,
  CreateItemResponseSchema,
  CreateLocationResponseSchema,
  CreateMerchantResponseSchema,
  CreateModifierGroupResponseSchema,
  CreateModifierResponseSchema,
  CreateOrderResponseSchema,
  CreateOrderTypeResponseSchema,
  CreatePosPaymentResponseSchema,
  CreateTenderResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  CurrencySchema,
  DeleteItemResponseSchema,
  DeleteLocationResponseSchema,
  DeleteMerchantResponseSchema,
  DeleteModifierGroupResponseSchema,
  DeleteModifierResponseSchema,
  DeleteOrderResponseSchema,
  DeleteOrderTypeResponseSchema,
  DeletePosPaymentResponseSchema,
  DeleteTenderResponseSchema,
  DeletedSchema,
  EmailSchema,
  GetItemResponseSchema,
  GetItemsResponseSchema,
  GetLocationResponseSchema,
  GetLocationsResponseSchema,
  GetMerchantResponseSchema,
  GetMerchantsResponseSchema,
  GetModifierGroupResponseSchema,
  GetModifierGroupsResponseSchema,
  GetModifierResponseSchema,
  GetModifiersResponseSchema,
  GetOrderResponseSchema,
  GetOrderTypeResponseSchema,
  GetOrderTypesResponseSchema,
  GetOrdersResponseSchema,
  GetPosPaymentResponseSchema,
  GetPosPaymentsResponseSchema,
  GetTenderResponseSchema,
  GetTendersResponseSchema,
  HiddenSchema,
  IdSchema,
  IdempotencyKeySchema,
  ModifierGroupFilterSchema,
  PaymentCardSchema,
  PercentageSchema,
  PhoneNumberSchema,
  PosBankAccountSchema,
  QuantitySchema,
  RowVersionSchema,
  SequenceSchema,
  ServiceChargeSchema,
  ServiceChargesSchema,
  UnitPriceSchema,
  UpdateItemResponseSchema,
  UpdateLocationResponseSchema,
  UpdateMerchantResponseSchema,
  UpdateModifierGroupResponseSchema,
  UpdateModifierResponseSchema,
  UpdateOrderResponseSchema,
  UpdateOrderTypeResponseSchema,
  UpdatePosPaymentResponseSchema,
  UpdateTenderResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const posRouter = t.router({
  getPosItems: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          abbreviation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Ch'] })),
          absent_at_location_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
              jsonSchemaExamples: [['12345', '67890']],
            }),
          ),
          available: Schema.optionalKey(AvailableSchema),
          available_for_pickup: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          available_online: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          categories: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(IdSchema),
                image_ids: Schema.optionalKey(Schema.Array(IdSchema)),
                name: Schema.optionalKey(Schema.String),
              }),
            ).annotate({
              jsonSchemaExamples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product code, e.g. UPC or EAN',
              jsonSchemaExamples: ['11910345'],
            }),
          ),
          cost: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          deleted: Schema.optionalKey(DeletedSchema),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Hot Chocolate'] }),
          ),
          hidden: Schema.optionalKey(HiddenSchema),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['#cocoa'] })),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          modifier_groups: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.optionalKey(IdSchema) })).annotate({
              jsonSchemaExamples: [[{ id: '12345' }]],
            }),
          ),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Cocoa'] }),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attribute_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Option 1'] }),
                ),
              }),
            ).annotate({
              description: "List of options pertaining to this item's attribute variation",
            }),
          ),
          present_at_all_locations: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          price_amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          price_currency: Schema.optionalKey(CurrencySchema),
          pricing_type: Schema.optionalKey(
            Schema.Literals(['fixed', 'variable', 'per_unit', 'other']).annotate({
              jsonSchemaExamples: ['fixed'],
            }),
          ),
          product_type: Schema.optionalKey(
            Schema.Literals(['regular', 'other']).annotate({ jsonSchemaExamples: ['regular'] }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SKU of the item',
              jsonSchemaExamples: ['11910345'],
            }),
          ),
          tax_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of Tax IDs for the product.',
              jsonSchemaExamples: [['12345', '67890']],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          variations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                created_at: Schema.optionalKey(CreatedAtSchema),
                id: Schema.optionalKey(IdSchema),
                item_id: Schema.optionalKey(IdSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Variation'] }),
                ),
                present_at_all_locations: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                ),
                price_amount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [10] }),
                ),
                price_currency: Schema.optionalKey(CurrencySchema),
                pricing_type: Schema.optionalKey(
                  Schema.Literals(['fixed', 'variable', 'other']).annotate({
                    jsonSchemaExamples: ['fixed'],
                  }),
                ),
                sequence: Schema.optionalKey(SequenceSchema),
                sku: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['11910345'] }),
                ),
                stockable: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                ),
                updated_at: Schema.optionalKey(UpdatedAtSchema),
                version: Schema.optionalKey(UpdatedBySchema),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  {
                    id: '12345',
                    image_ids: ['12345', '67890'],
                    item_id: '12345',
                    name: 'Food',
                    price_amount: 10,
                    price_currency: 'USD',
                    pricing_type: 'fixed',
                    sequence: 0,
                    sku: '11910345',
                  },
                ],
              ],
            }),
          ),
          version: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetItemResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          abbreviation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Ch'] })),
          absent_at_location_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
              jsonSchemaExamples: [['12345', '67890']],
            }),
          ),
          available: Schema.optionalKey(AvailableSchema),
          available_for_pickup: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          available_online: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          categories: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(IdSchema),
                image_ids: Schema.optionalKey(Schema.Array(IdSchema)),
                name: Schema.optionalKey(Schema.String),
              }),
            ).annotate({
              jsonSchemaExamples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product code, e.g. UPC or EAN',
              jsonSchemaExamples: ['11910345'],
            }),
          ),
          cost: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          deleted: Schema.optionalKey(DeletedSchema),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Hot Chocolate'] }),
          ),
          hidden: Schema.optionalKey(HiddenSchema),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          modifier_groups: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.optionalKey(IdSchema) })).annotate({
              jsonSchemaExamples: [[{ id: '12345' }]],
            }),
          ),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Cocoa'] }),
          options: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attribute_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Option 1'] }),
                ),
              }),
            ).annotate({
              description: "List of options pertaining to this item's attribute variation",
            }),
          ),
          present_at_all_locations: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          price_amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          price_currency: Schema.optionalKey(CurrencySchema),
          pricing_type: Schema.optionalKey(
            Schema.Literals(['fixed', 'variable', 'per_unit', 'other']).annotate({
              jsonSchemaExamples: ['fixed'],
            }),
          ),
          product_type: Schema.optionalKey(
            Schema.Literals(['regular', 'other']).annotate({ jsonSchemaExamples: ['regular'] }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SKU of the item',
              jsonSchemaExamples: ['11910345'],
            }),
          ),
          tax_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of Tax IDs for the product.',
              jsonSchemaExamples: [['12345', '67890']],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          variations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                created_at: Schema.optionalKey(CreatedAtSchema),
                id: Schema.optionalKey(IdSchema),
                item_id: Schema.optionalKey(IdSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Variation'] }),
                ),
                present_at_all_locations: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                ),
                price_amount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [10] }),
                ),
                price_currency: Schema.optionalKey(CurrencySchema),
                pricing_type: Schema.optionalKey(
                  Schema.Literals(['fixed', 'variable', 'other']).annotate({
                    jsonSchemaExamples: ['fixed'],
                  }),
                ),
                sequence: Schema.optionalKey(SequenceSchema),
                sku: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['11910345'] }),
                ),
                stockable: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                ),
                updated_at: Schema.optionalKey(UpdatedAtSchema),
                version: Schema.optionalKey(UpdatedBySchema),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  {
                    id: '12345',
                    image_ids: ['12345', '67890'],
                    item_id: '12345',
                    name: 'Food',
                    price_amount: 10,
                    price_currency: 'USD',
                    pricing_type: 'fixed',
                    sequence: 0,
                    sku: '11910345',
                  },
                ],
              ],
            }),
          ),
          version: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosLocations: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(AddressSchema),
          business_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The business name of the location',
              jsonSchemaExamples: ['Dunkin Donuts LLC'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          id: Schema.optionalKey(IdSchema),
          merchant_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the location',
              jsonSchemaExamples: ['Dunkin Donuts'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive', 'other'])).annotate({
              description: 'Status of this location.',
              jsonSchemaExamples: ['active'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosLocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosLocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosLocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(AddressSchema),
          business_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The business name of the location',
              jsonSchemaExamples: ['Dunkin Donuts LLC'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          merchant_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the location',
              jsonSchemaExamples: ['Dunkin Donuts'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive', 'other'])).annotate({
              description: 'Status of this location.',
              jsonSchemaExamples: ['active'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosMerchants: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetMerchantsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosMerchants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(AddressSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          id: Schema.optionalKey(IdSchema),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          main_location_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The main location ID of the merchant',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the merchant',
              jsonSchemaExamples: ['Dunkin Donuts'],
            }),
          ),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          service_charges: Schema.optionalKey(Schema.Array(ServiceChargeSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive', 'other'])).annotate({
              description: 'Status of this merchant.',
              jsonSchemaExamples: ['active'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMerchantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosMerchantsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMerchantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosMerchantsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteMerchantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosMerchantsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(AddressSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          main_location_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The main location ID of the merchant',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the merchant',
              jsonSchemaExamples: ['Dunkin Donuts'],
            }),
          ),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          service_charges: Schema.optionalKey(Schema.Array(ServiceChargeSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive', 'other'])).annotate({
              description: 'Status of this merchant.',
              jsonSchemaExamples: ['active'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMerchantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosModifierGroups: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetModifierGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosModifierGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          alternate_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          deleted: Schema.optionalKey(DeletedSchema),
          id: Schema.optionalKey(IdSchema),
          maximum_allowed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          ),
          minimum_required: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          modifiers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                alternate_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
                ),
                available: Schema.optionalKey(AvailableSchema),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Modifier'] }),
                ),
                price_amount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [10] }),
                ),
              }),
            ),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Modifier'] })),
          present_at_all_locations: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          selection_type: Schema.optionalKey(
            Schema.Literals(['single', 'multiple']).annotate({ jsonSchemaExamples: ['single'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateModifierGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosModifierGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetModifierGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosModifierGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteModifierGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosModifierGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          alternate_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          deleted: Schema.optionalKey(DeletedSchema),
          maximum_allowed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          ),
          minimum_required: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          modifiers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                alternate_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
                ),
                available: Schema.optionalKey(AvailableSchema),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Modifier'] }),
                ),
                price_amount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [10] }),
                ),
              }),
            ),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Modifier'] })),
          present_at_all_locations: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          selection_type: Schema.optionalKey(
            Schema.Literals(['single', 'multiple']).annotate({ jsonSchemaExamples: ['single'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateModifierGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosModifiers: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetModifiersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosModifiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          alternate_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
          ),
          available: Schema.optionalKey(AvailableSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          id: Schema.optionalKey(IdSchema),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          modifier_group_id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Modifier'] }),
          price_amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateModifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosModifiersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filter: Schema.optionalKey(ModifierGroupFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetModifierResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosModifiersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filter: Schema.optionalKey(ModifierGroupFilterSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteModifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosModifiersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          alternate_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
          ),
          available: Schema.optionalKey(AvailableSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          modifier_group_id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Modifier'] }),
          price_amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateModifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosOrderTypes: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetOrderTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosOrderTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          default: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          id: Schema.optionalKey(IdSchema),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Default order type'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateOrderTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosOrderTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrderTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosOrderTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteOrderTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosOrderTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          default: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Default order type'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateOrderTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosOrders: t.procedure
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
          location_id: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrdersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          closed_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-13'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          customer_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          customers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                emails: Schema.optionalKey(Schema.Array(EmailSchema)),
                first_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                last_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
                ),
                middle_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['D.'] }),
                ),
                phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
              }),
            ),
          ),
          discounts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['10% off'] }),
                ),
                product_id: Schema.optionalKey(IdSchema),
                scope: Schema.optionalKey(
                  Schema.Literals(['order', 'line_item']).annotate({
                    jsonSchemaExamples: ['order'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['percentage', 'flat_fee']).annotate({
                    jsonSchemaExamples: ['percentage'],
                  }),
                ),
              }),
            ),
          ),
          employee_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          fulfillments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                pickup_details: Schema.optionalKey(
                  Schema.Struct({
                    accepted_at: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
                        readOnly: true,
                      }),
                    ),
                    auto_complete_duration: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    cancel_reason: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'A description of why the pickup was canceled.',
                        jsonSchemaExamples: ['Not hungry'],
                      }),
                    ),
                    canceled_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    curbside_pickup_details: Schema.optionalKey(
                      Schema.Struct({
                        buyer_arrived_at: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                            jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                          }),
                        ),
                        curbside_details: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ).annotate({
                            description:
                              'Specific details for curbside pickup, such as parking number and vehicle model.',
                          }),
                        ),
                      }).annotate({ description: 'Specific details for curbside pickup.' }),
                    ),
                    expired_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    expires_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    is_curbside_pickup: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                      }),
                    ),
                    note: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                        jsonSchemaExamples: ['Pickup in the back.'],
                      }),
                    ),
                    picked_up_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    pickup_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    pickup_window_duration: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    placed_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    prep_time_duration: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    ready_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    recipient: Schema.optionalKey(
                      Schema.Struct({
                        address: Schema.optionalKey(AddressSchema),
                        customer_id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                        ),
                        display_name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Elon Musk'] }),
                        ),
                        email: Schema.optionalKey(EmailSchema),
                        phone_number: Schema.optionalKey(PhoneNumberSchema),
                      }),
                    ),
                    rejected_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    schedule_type: Schema.optionalKey(
                      Schema.Literal('scheduled').annotate({
                        description: 'The schedule type of the pickup fulfillment.',
                      }),
                    ),
                  }),
                ),
                shipment_details: Schema.optionalKey(Schema.Struct({})),
                status: Schema.optionalKey(
                  Schema.Literals([
                    'proposed',
                    'reserved',
                    'prepared',
                    'completed',
                    'cancelled',
                    'failed',
                    'other',
                  ]).annotate({ description: 'The state of the fulfillment.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['pickup', 'shipment']).annotate({
                    jsonSchemaExamples: ['shipment'],
                  }),
                ),
              }),
            ),
          ),
          id: Schema.optionalKey(IdSchema),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          line_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                applied_discounts: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      discount_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                      ),
                      id: Schema.optionalKey(IdSchema),
                    }),
                  ),
                ),
                applied_taxes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      id: Schema.optionalKey(IdSchema),
                      tax_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['sales-tax'] }),
                      ),
                    }),
                  ),
                ),
                id: Schema.optionalKey(IdSchema),
                item: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
                modifiers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      alternate_name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
                      ),
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                      ),
                      modifier_group_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['123'] }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['New York Strip Steak - no cheese'],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['New York Strip Steak'] }),
                ),
                quantity: Schema.optionalKey(QuantitySchema),
                total_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [27500],
                  }),
                ),
                total_discount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [3000],
                  }),
                ),
                total_tax: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [2000],
                  }),
                ),
                unit_price: Schema.optionalKey(UnitPriceSchema),
              }),
            ),
          ),
          location_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          merchant_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A note with information about this order, may be printed on the order receipt and displayed in apps',
            }),
          ),
          order_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-12'] }),
          ),
          order_number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1F'] })),
          order_type_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          payment_status: Schema.optionalKey(
            Schema.Literals([
              'open',
              'paid',
              'refunded',
              'credited',
              'partially_paid',
              'partially_refunded',
              'unknown',
            ]).annotate({
              description: 'Is this order paid or not?',
              jsonSchemaExamples: ['open'],
            }),
          ),
          payments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
              }),
            ),
          ),
          reference_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
              jsonSchemaExamples: ['my-order-001'],
            }),
          ),
          refunded: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          refunds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                location_id: Schema.optionalKey(IdSchema),
                reason: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['The reason for the refund being issued.'],
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['pending', 'approved', 'rejected', 'failed']),
                ),
                tender_id: Schema.optionalKey(IdSchema),
                transaction_id: Schema.optionalKey(IdSchema),
              }),
            ),
          ),
          seat: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['23F'] })),
          service_charges: Schema.optionalKey(ServiceChargesSchema),
          source: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'in-store',
                'online',
                'opt',
                'api',
                'kiosk',
                'caller-id',
                'google',
                'invoice',
              ]),
            ).annotate({
              description: 'Source of order. Indicates the way that the order was placed.',
              jsonSchemaExamples: ['api'],
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'open',
              'draft',
              'delivered',
              'delayed',
              'voided',
              'completed',
              'hidden',
            ]).annotate({
              description:
                "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
              jsonSchemaExamples: ['open'],
            }),
          ),
          table: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1F'] })),
          taxes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                auto_applied: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                    jsonSchemaExamples: [true],
                  }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['state-sales-tax'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The tax's name.",
                    jsonSchemaExamples: ['State Sales Tax'],
                  }),
                ),
                percentage: Schema.optionalKey(PercentageSchema),
                scope: Schema.optionalKey(Schema.Literals(['order', 'line_item'])),
                type: Schema.optionalKey(Schema.Literals(['unknown', 'additive', 'inclusive'])),
              }),
            ),
          ),
          tenders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [27500] })),
                buyer_tendered_cash_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                    jsonSchemaExamples: [27500],
                  }),
                ),
                card: Schema.optionalKey(PaymentCardSchema),
                card_entry_method: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals(['evm', 'swiped', 'keyed', 'on-file', 'contactless']),
                  ).annotate({
                    description:
                      'The entry method of the card. Only applicable when the tender type is card.',
                    jsonSchemaExamples: ['swiped'],
                  }),
                ),
                card_status: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals(['authorized', 'captured', 'failed', 'voided']),
                  ).annotate({
                    description:
                      'The status of the card. Only applicable when the tender type is card.',
                    jsonSchemaExamples: ['authorized'],
                  }),
                ),
                change_back_cash_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                    jsonSchemaExamples: [27500],
                  }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                location_id: Schema.optionalKey(IdSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['10% off'] }),
                ),
                note: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'An optional note associated with the tender at the time of payment.',
                    ],
                  }),
                ),
                payment_id: Schema.optionalKey(IdSchema),
                percentage: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [10] }),
                ),
                total_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [27.5],
                  }),
                ),
                total_discount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [3],
                  }),
                ),
                total_processing_fee: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_refund: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_service_charge: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_tax: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [2.75],
                  }),
                ),
                total_tip: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [7],
                  }),
                ),
                transaction_id: Schema.optionalKey(IdSchema),
                type: Schema.optionalKey(
                  Schema.Literals(['cash', 'card', 'other']).annotate({
                    jsonSchemaExamples: ['cash'],
                  }),
                ),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.String),
          total_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [275],
            }),
          ),
          total_discount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [300],
            }),
          ),
          total_refund: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          total_service_charge: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [275],
            }),
          ),
          total_tip: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [700],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          version: Schema.optionalKey(VersionSchema),
          voided: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          voided_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          closed_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-13'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          customer_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          customers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                emails: Schema.optionalKey(Schema.Array(EmailSchema)),
                first_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                last_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
                ),
                middle_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['D.'] }),
                ),
                phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
              }),
            ),
          ),
          discounts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['10% off'] }),
                ),
                product_id: Schema.optionalKey(IdSchema),
                scope: Schema.optionalKey(
                  Schema.Literals(['order', 'line_item']).annotate({
                    jsonSchemaExamples: ['order'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['percentage', 'flat_fee']).annotate({
                    jsonSchemaExamples: ['percentage'],
                  }),
                ),
              }),
            ),
          ),
          employee_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          fulfillments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                pickup_details: Schema.optionalKey(
                  Schema.Struct({
                    accepted_at: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
                        readOnly: true,
                      }),
                    ),
                    auto_complete_duration: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    cancel_reason: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'A description of why the pickup was canceled.',
                        jsonSchemaExamples: ['Not hungry'],
                      }),
                    ),
                    canceled_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    curbside_pickup_details: Schema.optionalKey(
                      Schema.Struct({
                        buyer_arrived_at: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                            jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                          }),
                        ),
                        curbside_details: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ).annotate({
                            description:
                              'Specific details for curbside pickup, such as parking number and vehicle model.',
                          }),
                        ),
                      }).annotate({ description: 'Specific details for curbside pickup.' }),
                    ),
                    expired_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    expires_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    is_curbside_pickup: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                      }),
                    ),
                    note: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                        jsonSchemaExamples: ['Pickup in the back.'],
                      }),
                    ),
                    picked_up_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    pickup_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    pickup_window_duration: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    placed_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    prep_time_duration: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    ready_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    recipient: Schema.optionalKey(
                      Schema.Struct({
                        address: Schema.optionalKey(AddressSchema),
                        customer_id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                        ),
                        display_name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Elon Musk'] }),
                        ),
                        email: Schema.optionalKey(EmailSchema),
                        phone_number: Schema.optionalKey(PhoneNumberSchema),
                      }),
                    ),
                    rejected_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    schedule_type: Schema.optionalKey(
                      Schema.Literal('scheduled').annotate({
                        description: 'The schedule type of the pickup fulfillment.',
                      }),
                    ),
                  }),
                ),
                shipment_details: Schema.optionalKey(Schema.Struct({})),
                status: Schema.optionalKey(
                  Schema.Literals([
                    'proposed',
                    'reserved',
                    'prepared',
                    'completed',
                    'cancelled',
                    'failed',
                    'other',
                  ]).annotate({ description: 'The state of the fulfillment.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['pickup', 'shipment']).annotate({
                    jsonSchemaExamples: ['shipment'],
                  }),
                ),
              }),
            ),
          ),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          line_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                applied_discounts: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      discount_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                      ),
                      id: Schema.optionalKey(IdSchema),
                    }),
                  ),
                ),
                applied_taxes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      id: Schema.optionalKey(IdSchema),
                      tax_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['sales-tax'] }),
                      ),
                    }),
                  ),
                ),
                id: Schema.optionalKey(IdSchema),
                item: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
                modifiers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      alternate_name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
                      ),
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                      ),
                      modifier_group_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['123'] }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['New York Strip Steak - no cheese'],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['New York Strip Steak'] }),
                ),
                quantity: Schema.optionalKey(QuantitySchema),
                total_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [27500],
                  }),
                ),
                total_discount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [3000],
                  }),
                ),
                total_tax: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [2000],
                  }),
                ),
                unit_price: Schema.optionalKey(UnitPriceSchema),
              }),
            ),
          ),
          location_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          merchant_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A note with information about this order, may be printed on the order receipt and displayed in apps',
            }),
          ),
          order_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-12'] }),
          ),
          order_number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1F'] })),
          order_type_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          payment_status: Schema.optionalKey(
            Schema.Literals([
              'open',
              'paid',
              'refunded',
              'credited',
              'partially_paid',
              'partially_refunded',
              'unknown',
            ]).annotate({
              description: 'Is this order paid or not?',
              jsonSchemaExamples: ['open'],
            }),
          ),
          payments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
              }),
            ),
          ),
          reference_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
              jsonSchemaExamples: ['my-order-001'],
            }),
          ),
          refunded: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          refunds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                location_id: Schema.optionalKey(IdSchema),
                reason: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['The reason for the refund being issued.'],
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['pending', 'approved', 'rejected', 'failed']),
                ),
                tender_id: Schema.optionalKey(IdSchema),
                transaction_id: Schema.optionalKey(IdSchema),
              }),
            ),
          ),
          seat: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['23F'] })),
          service_charges: Schema.optionalKey(ServiceChargesSchema),
          source: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'in-store',
                'online',
                'opt',
                'api',
                'kiosk',
                'caller-id',
                'google',
                'invoice',
              ]),
            ).annotate({
              description: 'Source of order. Indicates the way that the order was placed.',
              jsonSchemaExamples: ['api'],
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'open',
              'draft',
              'delivered',
              'delayed',
              'voided',
              'completed',
              'hidden',
            ]).annotate({
              description:
                "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
              jsonSchemaExamples: ['open'],
            }),
          ),
          table: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1F'] })),
          taxes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                auto_applied: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                    jsonSchemaExamples: [true],
                  }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['state-sales-tax'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The tax's name.",
                    jsonSchemaExamples: ['State Sales Tax'],
                  }),
                ),
                percentage: Schema.optionalKey(PercentageSchema),
                scope: Schema.optionalKey(Schema.Literals(['order', 'line_item'])),
                type: Schema.optionalKey(Schema.Literals(['unknown', 'additive', 'inclusive'])),
              }),
            ),
          ),
          tenders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [27500] })),
                buyer_tendered_cash_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                    jsonSchemaExamples: [27500],
                  }),
                ),
                card: Schema.optionalKey(PaymentCardSchema),
                card_entry_method: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals(['evm', 'swiped', 'keyed', 'on-file', 'contactless']),
                  ).annotate({
                    description:
                      'The entry method of the card. Only applicable when the tender type is card.',
                    jsonSchemaExamples: ['swiped'],
                  }),
                ),
                card_status: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals(['authorized', 'captured', 'failed', 'voided']),
                  ).annotate({
                    description:
                      'The status of the card. Only applicable when the tender type is card.',
                    jsonSchemaExamples: ['authorized'],
                  }),
                ),
                change_back_cash_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                    jsonSchemaExamples: [27500],
                  }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                location_id: Schema.optionalKey(IdSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['10% off'] }),
                ),
                note: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'An optional note associated with the tender at the time of payment.',
                    ],
                  }),
                ),
                payment_id: Schema.optionalKey(IdSchema),
                percentage: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [10] }),
                ),
                total_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [27.5],
                  }),
                ),
                total_discount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [3],
                  }),
                ),
                total_processing_fee: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_refund: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_service_charge: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_tax: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [2.75],
                  }),
                ),
                total_tip: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [7],
                  }),
                ),
                transaction_id: Schema.optionalKey(IdSchema),
                type: Schema.optionalKey(
                  Schema.Literals(['cash', 'card', 'other']).annotate({
                    jsonSchemaExamples: ['cash'],
                  }),
                ),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.String),
          total_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [275],
            }),
          ),
          total_discount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [300],
            }),
          ),
          total_refund: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          total_service_charge: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [275],
            }),
          ),
          total_tip: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [700],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          version: Schema.optionalKey(VersionSchema),
          voided: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          voided_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosOrdersIdPay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          closed_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-13'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          customer_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          customers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                emails: Schema.optionalKey(Schema.Array(EmailSchema)),
                first_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                last_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
                ),
                middle_name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['D.'] }),
                ),
                phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
              }),
            ),
          ),
          discounts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['10% off'] }),
                ),
                product_id: Schema.optionalKey(IdSchema),
                scope: Schema.optionalKey(
                  Schema.Literals(['order', 'line_item']).annotate({
                    jsonSchemaExamples: ['order'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['percentage', 'flat_fee']).annotate({
                    jsonSchemaExamples: ['percentage'],
                  }),
                ),
              }),
            ),
          ),
          employee_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          fulfillments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
                pickup_details: Schema.optionalKey(
                  Schema.Struct({
                    accepted_at: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
                        readOnly: true,
                      }),
                    ),
                    auto_complete_duration: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    cancel_reason: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'A description of why the pickup was canceled.',
                        jsonSchemaExamples: ['Not hungry'],
                      }),
                    ),
                    canceled_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    curbside_pickup_details: Schema.optionalKey(
                      Schema.Struct({
                        buyer_arrived_at: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                            jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                          }),
                        ),
                        curbside_details: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ).annotate({
                            description:
                              'Specific details for curbside pickup, such as parking number and vehicle model.',
                          }),
                        ),
                      }).annotate({ description: 'Specific details for curbside pickup.' }),
                    ),
                    expired_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    expires_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    is_curbside_pickup: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                      }),
                    ),
                    note: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                        jsonSchemaExamples: ['Pickup in the back.'],
                      }),
                    ),
                    picked_up_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    pickup_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    pickup_window_duration: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    placed_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    prep_time_duration: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                        jsonSchemaExamples: ['P1W3D'],
                      }),
                    ),
                    ready_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    recipient: Schema.optionalKey(
                      Schema.Struct({
                        address: Schema.optionalKey(AddressSchema),
                        customer_id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                        ),
                        display_name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Elon Musk'] }),
                        ),
                        email: Schema.optionalKey(EmailSchema),
                        phone_number: Schema.optionalKey(PhoneNumberSchema),
                      }),
                    ),
                    rejected_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        jsonSchemaExamples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    schedule_type: Schema.optionalKey(
                      Schema.Literal('scheduled').annotate({
                        description: 'The schedule type of the pickup fulfillment.',
                      }),
                    ),
                  }),
                ),
                shipment_details: Schema.optionalKey(Schema.Struct({})),
                status: Schema.optionalKey(
                  Schema.Literals([
                    'proposed',
                    'reserved',
                    'prepared',
                    'completed',
                    'cancelled',
                    'failed',
                    'other',
                  ]).annotate({ description: 'The state of the fulfillment.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['pickup', 'shipment']).annotate({
                    jsonSchemaExamples: ['shipment'],
                  }),
                ),
              }),
            ),
          ),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          line_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                applied_discounts: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      discount_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                      ),
                      id: Schema.optionalKey(IdSchema),
                    }),
                  ),
                ),
                applied_taxes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      id: Schema.optionalKey(IdSchema),
                      tax_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['sales-tax'] }),
                      ),
                    }),
                  ),
                ),
                id: Schema.optionalKey(IdSchema),
                item: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(IdSchema) })),
                modifiers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      alternate_name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Modifier New'] }),
                      ),
                      amount: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [27500],
                        }),
                      ),
                      currency: Schema.optionalKey(CurrencySchema),
                      id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
                      ),
                      modifier_group_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['123'] }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['New York Strip Steak - no cheese'],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['New York Strip Steak'] }),
                ),
                quantity: Schema.optionalKey(QuantitySchema),
                total_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [27500],
                  }),
                ),
                total_discount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [3000],
                  }),
                ),
                total_tax: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [2000],
                  }),
                ),
                unit_price: Schema.optionalKey(UnitPriceSchema),
              }),
            ),
          ),
          location_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          merchant_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A note with information about this order, may be printed on the order receipt and displayed in apps',
            }),
          ),
          order_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-12'] }),
          ),
          order_number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1F'] })),
          order_type_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          payment_status: Schema.optionalKey(
            Schema.Literals([
              'open',
              'paid',
              'refunded',
              'credited',
              'partially_paid',
              'partially_refunded',
              'unknown',
            ]).annotate({
              description: 'Is this order paid or not?',
              jsonSchemaExamples: ['open'],
            }),
          ),
          payments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
              }),
            ),
          ),
          reference_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
              jsonSchemaExamples: ['my-order-001'],
            }),
          ),
          refunded: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          refunds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                location_id: Schema.optionalKey(IdSchema),
                reason: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['The reason for the refund being issued.'],
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['pending', 'approved', 'rejected', 'failed']),
                ),
                tender_id: Schema.optionalKey(IdSchema),
                transaction_id: Schema.optionalKey(IdSchema),
              }),
            ),
          ),
          seat: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['23F'] })),
          service_charges: Schema.optionalKey(ServiceChargesSchema),
          source: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'in-store',
                'online',
                'opt',
                'api',
                'kiosk',
                'caller-id',
                'google',
                'invoice',
              ]),
            ).annotate({
              description: 'Source of order. Indicates the way that the order was placed.',
              jsonSchemaExamples: ['api'],
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'open',
              'draft',
              'delivered',
              'delayed',
              'voided',
              'completed',
              'hidden',
            ]).annotate({
              description:
                "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
              jsonSchemaExamples: ['open'],
            }),
          ),
          table: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1F'] })),
          taxes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [27500] }),
                ),
                auto_applied: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                    jsonSchemaExamples: [true],
                  }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['state-sales-tax'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The tax's name.",
                    jsonSchemaExamples: ['State Sales Tax'],
                  }),
                ),
                percentage: Schema.optionalKey(PercentageSchema),
                scope: Schema.optionalKey(Schema.Literals(['order', 'line_item'])),
                type: Schema.optionalKey(Schema.Literals(['unknown', 'additive', 'inclusive'])),
              }),
            ),
          ),
          tenders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [27500] })),
                buyer_tendered_cash_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                    jsonSchemaExamples: [27500],
                  }),
                ),
                card: Schema.optionalKey(PaymentCardSchema),
                card_entry_method: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals(['evm', 'swiped', 'keyed', 'on-file', 'contactless']),
                  ).annotate({
                    description:
                      'The entry method of the card. Only applicable when the tender type is card.',
                    jsonSchemaExamples: ['swiped'],
                  }),
                ),
                card_status: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals(['authorized', 'captured', 'failed', 'voided']),
                  ).annotate({
                    description:
                      'The status of the card. Only applicable when the tender type is card.',
                    jsonSchemaExamples: ['authorized'],
                  }),
                ),
                change_back_cash_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                    jsonSchemaExamples: [27500],
                  }),
                ),
                currency: Schema.optionalKey(CurrencySchema),
                id: Schema.optionalKey(IdSchema),
                location_id: Schema.optionalKey(IdSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['10% off'] }),
                ),
                note: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'An optional note associated with the tender at the time of payment.',
                    ],
                  }),
                ),
                payment_id: Schema.optionalKey(IdSchema),
                percentage: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [10] }),
                ),
                total_amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [27.5],
                  }),
                ),
                total_discount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [3],
                  }),
                ),
                total_processing_fee: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_refund: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_service_charge: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [0],
                  }),
                ),
                total_tax: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [2.75],
                  }),
                ),
                total_tip: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [7],
                  }),
                ),
                transaction_id: Schema.optionalKey(IdSchema),
                type: Schema.optionalKey(
                  Schema.Literals(['cash', 'card', 'other']).annotate({
                    jsonSchemaExamples: ['cash'],
                  }),
                ),
              }),
            ),
          ),
          title: Schema.optionalKey(Schema.String),
          total_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [275],
            }),
          ),
          total_discount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [300],
            }),
          ),
          total_refund: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          total_service_charge: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [275],
            }),
          ),
          total_tip: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [700],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          version: Schema.optionalKey(VersionSchema),
          voided: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          voided_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosPayments: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetPosPaymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          amount: Schema.Number.annotate({ jsonSchemaExamples: [27.5] }),
          app_fee: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
              jsonSchemaExamples: [3],
            }),
          ),
          approved: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The initial amount of money approved for this payment.',
              jsonSchemaExamples: [37.5],
            }),
          ),
          bank_account: Schema.optionalKey(PosBankAccountSchema),
          card_details: Schema.optionalKey(
            Schema.Struct({ card: Schema.optionalKey(PaymentCardSchema) }),
          ),
          cash: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The amount of cash given by the customer.',
                }),
              ),
              charge_back_amount: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
                }),
              ),
            }).annotate({ description: 'Cash details for this payment' }),
          ),
          change_back_cash_amount: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [20] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: CurrencySchema,
          customer_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          device_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          employee_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          external_details: Schema.optionalKey(
            Schema.Struct({
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description:
                  'A description of the external payment source. For example, \n"Food Delivery Service".',
              }),
              source_fee_amount: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The fees paid to the source. The amount minus this field is the net amount seller receives.',
                  jsonSchemaExamples: [2.5],
                }),
              ),
              source_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description: 'An ID to associate the payment to its originating source.',
                }),
              ),
              type: Schema.Literals([
                'check',
                'bank_transfer',
                'other_gift_card',
                'crypto',
                'square_cash',
                'social',
                'external',
                'emoney',
                'card',
                'stored_balance',
                'food_voucher',
                'other',
              ]).annotate({
                description:
                  'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
              }),
            }).annotate({ description: 'Details about an external payment.' }),
          ),
          external_payment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          id: Schema.optionalKey(IdSchema),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          location_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          merchant_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          order_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          processing_fees: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1.05] })),
                effective_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'] }),
                ),
                processing_type: Schema.optionalKey(Schema.Literals(['initial', 'adjustment'])),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  {
                    amount: 1.05,
                    effective_at: '2020-09-30T07:43:32.000Z',
                    processing_type: 'initial',
                  },
                ],
              ],
            }),
          ),
          refunded: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The initial amount of money approved for this payment.',
              jsonSchemaExamples: [37.5],
            }),
          ),
          service_charges: Schema.optionalKey(ServiceChargesSchema),
          source: Schema.optionalKey(
            Schema.Literals([
              'card',
              'bank_account',
              'wallet',
              'bnpl',
              'cash',
              'external',
              'other',
            ]).annotate({
              description: 'Source of this payment.',
              jsonSchemaExamples: ['external'],
            }),
          ),
          source_id: Schema.String.annotate({
            description:
              'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
            jsonSchemaExamples: ['12345'],
          }),
          status: Schema.optionalKey(
            Schema.Literals([
              'approved',
              'pending',
              'completed',
              'canceled',
              'failed',
              'other',
            ]).annotate({
              description: 'Status of this payment.',
              jsonSchemaExamples: ['approved'],
            }),
          ),
          tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          tender_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          tip: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [37.5] })),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          wallet: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(
                Schema.Literals(['authorized', 'captured', 'voided', 'failed', 'other']).annotate({
                  description:
                    'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
                }),
              ),
            }).annotate({
              description:
                'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePosPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPosPaymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePosPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          amount: Schema.Number.annotate({ jsonSchemaExamples: [27.5] }),
          app_fee: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
              jsonSchemaExamples: [3],
            }),
          ),
          approved: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The initial amount of money approved for this payment.',
              jsonSchemaExamples: [37.5],
            }),
          ),
          bank_account: Schema.optionalKey(PosBankAccountSchema),
          card_details: Schema.optionalKey(
            Schema.Struct({ card: Schema.optionalKey(PaymentCardSchema) }),
          ),
          cash: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The amount of cash given by the customer.',
                }),
              ),
              charge_back_amount: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
                }),
              ),
            }).annotate({ description: 'Cash details for this payment' }),
          ),
          change_back_cash_amount: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [20] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: CurrencySchema,
          customer_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          device_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          employee_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          external_details: Schema.optionalKey(
            Schema.Struct({
              source: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description:
                  'A description of the external payment source. For example, \n"Food Delivery Service".',
              }),
              source_fee_amount: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The fees paid to the source. The amount minus this field is the net amount seller receives.',
                  jsonSchemaExamples: [2.5],
                }),
              ),
              source_id: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description: 'An ID to associate the payment to its originating source.',
                }),
              ),
              type: Schema.Literals([
                'check',
                'bank_transfer',
                'other_gift_card',
                'crypto',
                'square_cash',
                'social',
                'external',
                'emoney',
                'card',
                'stored_balance',
                'food_voucher',
                'other',
              ]).annotate({
                description:
                  'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
              }),
            }).annotate({ description: 'Details about an external payment.' }),
          ),
          external_payment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          idempotency_key: Schema.optionalKey(IdempotencyKeySchema),
          location_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          merchant_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          order_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          processing_fees: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1.05] })),
                effective_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'] }),
                ),
                processing_type: Schema.optionalKey(Schema.Literals(['initial', 'adjustment'])),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  {
                    amount: 1.05,
                    effective_at: '2020-09-30T07:43:32.000Z',
                    processing_type: 'initial',
                  },
                ],
              ],
            }),
          ),
          refunded: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The initial amount of money approved for this payment.',
              jsonSchemaExamples: [37.5],
            }),
          ),
          service_charges: Schema.optionalKey(ServiceChargesSchema),
          source: Schema.optionalKey(
            Schema.Literals([
              'card',
              'bank_account',
              'wallet',
              'bnpl',
              'cash',
              'external',
              'other',
            ]).annotate({
              description: 'Source of this payment.',
              jsonSchemaExamples: ['external'],
            }),
          ),
          source_id: Schema.String.annotate({
            description:
              'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
            jsonSchemaExamples: ['12345'],
          }),
          status: Schema.optionalKey(
            Schema.Literals([
              'approved',
              'pending',
              'completed',
              'canceled',
              'failed',
              'other',
            ]).annotate({
              description: 'Status of this payment.',
              jsonSchemaExamples: ['approved'],
            }),
          ),
          tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
          tender_id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          tip: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
          total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [37.5] })),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          wallet: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(
                Schema.Literals(['authorized', 'captured', 'voided', 'failed', 'other']).annotate({
                  description:
                    'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
                }),
              ),
            }).annotate({
              description:
                'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePosPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosTenders: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetTendersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosTenders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(ActiveSchema),
          allows_tipping: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Allow tipping on payment from tender' }),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          editable: Schema.optionalKey(HiddenSchema),
          hidden: Schema.optionalKey(HiddenSchema),
          id: Schema.optionalKey(IdSchema),
          key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['com.clover.tender.cash'],
            }),
          ),
          label: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cash'] }),
          ),
          opens_cash_drawer: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'If this tender opens the cash drawer' }),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosTendersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTenderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosTendersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosTendersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(ActiveSchema),
          allows_tipping: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Allow tipping on payment from tender' }),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          editable: Schema.optionalKey(HiddenSchema),
          hidden: Schema.optionalKey(HiddenSchema),
          key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['com.clover.tender.cash'],
            }),
          ),
          label: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cash'] }),
          ),
          opens_cash_drawer: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'If this tender opens the cash drawer' }),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
