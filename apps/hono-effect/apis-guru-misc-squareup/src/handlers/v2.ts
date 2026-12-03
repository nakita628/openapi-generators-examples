import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccumulateLoyaltyPointsRequestSchema,
  AdjustLoyaltyPointsRequestSchema,
  BatchChangeInventoryRequestSchema,
  BatchDeleteCatalogObjectsRequestSchema,
  BatchRetrieveCatalogObjectsRequestSchema,
  BatchRetrieveInventoryChangesRequestSchema,
  BatchRetrieveInventoryCountsRequestSchema,
  BatchRetrieveOrdersRequestSchema,
  BatchUpsertCatalogObjectsRequestSchema,
  BulkCreateTeamMembersRequestSchema,
  BulkUpdateTeamMembersRequestSchema,
  CalculateLoyaltyPointsRequestSchema,
  CalculateOrderRequestSchema,
  CancelBookingRequestSchema,
  CancelInvoiceRequestSchema,
  CancelPaymentByIdempotencyKeyRequestSchema,
  ChargeRequestSchema,
  CreateBookingRequestSchema,
  CreateBreakTypeRequestSchema,
  CreateCardRequestSchema,
  CreateCheckoutRequestSchema,
  CreateCustomerCardRequestSchema,
  CreateCustomerGroupRequestSchema,
  CreateCustomerRequestSchema,
  CreateDeviceCodeRequestSchema,
  CreateDisputeEvidenceTextRequestSchema,
  CreateGiftCardActivityRequestSchema,
  CreateGiftCardRequestSchema,
  CreateInvoiceRequestSchema,
  CreateLocationRequestSchema,
  CreateLoyaltyAccountRequestSchema,
  CreateLoyaltyRewardRequestSchema,
  CreateOrderRequestSchema,
  CreatePaymentRequestSchema,
  CreateRefundRequestSchema,
  CreateShiftRequestSchema,
  CreateSubscriptionRequestSchema,
  CreateTeamMemberRequestSchema,
  CreateTerminalCheckoutRequestSchema,
  CreateTerminalRefundRequestSchema,
  LinkCustomerToGiftCardRequestSchema,
  PayOrderRequestSchema,
  PublishInvoiceRequestSchema,
  RedeemLoyaltyRewardRequestSchema,
  RefundPaymentRequestSchema,
  RegisterDomainRequestSchema,
  RetrieveGiftCardFromGANRequestSchema,
  RetrieveGiftCardFromNonceRequestSchema,
  SearchAvailabilityRequestSchema,
  SearchCatalogItemsRequestSchema,
  SearchCatalogObjectsRequestSchema,
  SearchCustomersRequestSchema,
  SearchInvoicesRequestSchema,
  SearchLoyaltyAccountsRequestSchema,
  SearchLoyaltyEventsRequestSchema,
  SearchLoyaltyRewardsRequestSchema,
  SearchOrdersRequestSchema,
  SearchShiftsRequestSchema,
  SearchSubscriptionsRequestSchema,
  SearchTeamMembersRequestSchema,
  SearchTerminalCheckoutsRequestSchema,
  SearchTerminalRefundsRequestSchema,
  UnlinkCustomerFromGiftCardRequestSchema,
  UpdateBookingRequestSchema,
  UpdateBreakTypeRequestSchema,
  UpdateCustomerGroupRequestSchema,
  UpdateCustomerRequestSchema,
  UpdateInvoiceRequestSchema,
  UpdateItemModifierListsRequestSchema,
  UpdateItemTaxesRequestSchema,
  UpdateLocationRequestSchema,
  UpdateOrderRequestSchema,
  UpdatePaymentRequestSchema,
  UpdateShiftRequestSchema,
  UpdateSubscriptionRequestSchema,
  UpdateTeamMemberRequestSchema,
  UpdateWageSettingRequestSchema,
  UpdateWorkweekConfigRequestSchema,
  UpsertCatalogObjectRequestSchema,
  UpsertSnippetRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/apple-pay/domains',
    sValidator('json', Schema.toStandardSchemaV1(RegisterDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          location_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/by-v1-id/:v1_bank_account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ v1_bank_account_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/:bank_account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bank_account_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings',
    sValidator('json', Schema.toStandardSchemaV1(CreateBookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/availability/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchAvailabilityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/bookings/business-booking-profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/bookings/team-member-booking-profiles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookable_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/team-member-booking-profiles/:team_member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:booking_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ booking_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/bookings/:booking_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ booking_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:booking_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ booking_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CancelBookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cards',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          customer_id: Schema.optionalKey(Schema.String),
          include_disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          reference_id: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/cards',
    sValidator('json', Schema.toStandardSchemaV1(CreateCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cards/:card_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/cards/:card_id/disable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          sort_order: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shift_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shift_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-delete',
    sValidator('json', Schema.toStandardSchemaV1(BatchDeleteCatalogObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-retrieve',
    sValidator('json', Schema.toStandardSchemaV1(BatchRetrieveCatalogObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-upsert',
    sValidator('json', Schema.toStandardSchemaV1(BatchUpsertCatalogObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/catalog/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/catalog/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(Schema.String),
          catalog_version: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/object',
    sValidator('json', Schema.toStandardSchemaV1(UpsertCatalogObjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/object/:object_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ object_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_related_objects: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          catalog_version: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/object/:object_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ object_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchCatalogObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/search-catalog-items',
    sValidator('json', Schema.toStandardSchemaV1(SearchCatalogItemsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/update-item-modifier-lists',
    sValidator('json', Schema.toStandardSchemaV1(UpdateItemModifierListsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/update-item-taxes',
    sValidator('json', Schema.toStandardSchemaV1(UpdateItemTaxesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort_field: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    sValidator('json', Schema.toStandardSchemaV1(CreateCustomerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/groups',
    sValidator('json', Schema.toStandardSchemaV1(CreateCustomerGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/groups/:group_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/groups/:group_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCustomerGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/groups/:group_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchCustomersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/segments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/segments/:segment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCustomerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customer_id/cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateCustomerCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/cards/:card_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, card_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/groups/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/devices/codes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          product_type: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/devices/codes',
    sValidator('json', Schema.toStandardSchemaV1(CreateDeviceCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/devices/codes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          states: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/accept',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/evidence-text',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateDisputeEvidenceTextRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dispute_id: Schema.String, evidence_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dispute_id: Schema.String, evidence_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/submit-evidence',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/employees',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/employees/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/gift-cards',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          customer_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards',
    sValidator('json', Schema.toStandardSchemaV1(CreateGiftCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/gift-cards/activities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift_card_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/activities',
    sValidator('json', Schema.toStandardSchemaV1(CreateGiftCardActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/from-gan',
    sValidator('json', Schema.toStandardSchemaV1(RetrieveGiftCardFromGANRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/from-nonce',
    sValidator('json', Schema.toStandardSchemaV1(RetrieveGiftCardFromNonceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/link-customer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ gift_card_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LinkCustomerToGiftCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/unlink-customer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ gift_card_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UnlinkCustomerFromGiftCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/gift-cards/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/adjustment/:adjustment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ adjustment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/adjustments/:adjustment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ adjustment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-change',
    sValidator('json', Schema.toStandardSchemaV1(BatchChangeInventoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-retrieve-changes',
    sValidator('json', Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-retrieve-counts',
    sValidator('json', Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/changes/batch-create',
    sValidator('json', Schema.toStandardSchemaV1(BatchChangeInventoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/changes/batch-retrieve',
    sValidator('json', Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/counts/batch-retrieve',
    sValidator('json', Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-count/:physical_count_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ physical_count_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-counts/:physical_count_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ physical_count_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/transfers/:transfer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transfer_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ catalog_object_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_ids: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id/changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ catalog_object_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_ids: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices',
    sValidator('json', Schema.toStandardSchemaV1(CreateInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchInvoicesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices/:invoice_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoices/:invoice_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoices/:invoice_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CancelInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/publish',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PublishInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/break-types',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/labor/break-types',
    sValidator('json', Schema.toStandardSchemaV1(CreateBreakTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/break-types/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/break-types/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBreakTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/labor/break-types/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/employee-wages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/employee-wages/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/labor/shifts',
    sValidator('json', Schema.toStandardSchemaV1(CreateShiftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/labor/shifts/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchShiftsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/shifts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/shifts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateShiftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/labor/shifts/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/team-member-wages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/team-member-wages/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/workweek-configs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/workweek-configs/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWorkweekConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/locations',
    sValidator('json', Schema.toStandardSchemaV1(CreateLocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/locations/:location_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateLocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/checkouts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateCheckoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/refunds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChargeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions/:transaction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/capture',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/refund',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/void',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts',
    sValidator('json', Schema.toStandardSchemaV1(CreateLoyaltyAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchLoyaltyAccountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/accounts/:account_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/accumulate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccumulateLoyaltyPointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/adjust',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AdjustLoyaltyPointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/events/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchLoyaltyEventsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/loyalty/programs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/loyalty/programs/:program_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ program_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/programs/:program_id/calculate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ program_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CalculateLoyaltyPointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards',
    sValidator('json', Schema.toStandardSchemaV1(CreateLoyaltyRewardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchLoyaltyRewardsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/rewards/:reward_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reward_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/loyalty/rewards/:reward_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reward_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards/:reward_id/redeem',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reward_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RedeemLoyaltyRewardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants/:merchant_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchant_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders',
    sValidator('json', Schema.toStandardSchemaV1(CreateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/batch-retrieve',
    sValidator('json', Schema.toStandardSchemaV1(BatchRetrieveOrdersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/calculate',
    sValidator('json', Schema.toStandardSchemaV1(CalculateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchOrdersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders/:order_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/orders/:order_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/:order_id/pay',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PayOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          total: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          last_4: Schema.optionalKey(Schema.String),
          card_brand: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments',
    sValidator('json', Schema.toStandardSchemaV1(CreatePaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/cancel',
    sValidator('json', Schema.toStandardSchemaV1(CancelPaymentByIdempotencyKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:payment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/payments/:payment_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/complete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          source_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/refunds',
    sValidator('json', Schema.toStandardSchemaV1(RefundPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds/:refund_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ refund_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/sites', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/sites/:site_id/snippet',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sites/:site_id/snippet',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpsertSnippetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sites/:site_id/snippet',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions',
    sValidator('json', Schema.toStandardSchemaV1(CreateSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/subscriptions/:subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/resume',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members',
    sValidator('json', Schema.toStandardSchemaV1(CreateTeamMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members/bulk-create',
    sValidator('json', Schema.toStandardSchemaV1(BulkCreateTeamMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members/bulk-update',
    sValidator('json', Schema.toStandardSchemaV1(BulkUpdateTeamMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchTeamMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/team-members/:team_member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTeamMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/team-members/:team_member_id/wage-setting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id/wage-setting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWageSettingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts',
    sValidator('json', Schema.toStandardSchemaV1(CreateTerminalCheckoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchTerminalCheckoutsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/checkouts/:checkout_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ checkout_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/:checkout_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ checkout_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds',
    sValidator('json', Schema.toStandardSchemaV1(CreateTerminalRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchTerminalRefundsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/refunds/:terminal_refund_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terminal_refund_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds/:terminal_refund_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terminal_refund_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
