import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/v2/apple-pay/domains', tbValidator('json', RegisterDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/bank-accounts',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        location_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/by-v1-id/:v1_bank_account_id',
    tbValidator('param', Type.Object({ v1_bank_account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/:bank_account_id',
    tbValidator('param', Type.Object({ bank_account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/bookings', tbValidator('json', CreateBookingRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/bookings/availability/search',
    tbValidator('json', SearchAvailabilityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/bookings/business-booking-profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/bookings/team-member-booking-profiles',
    tbValidator(
      'query',
      Type.Object({
        bookable_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/team-member-booking-profiles/:team_member_id',
    tbValidator('param', Type.Object({ team_member_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:booking_id',
    tbValidator('param', Type.Object({ booking_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/bookings/:booking_id',
    tbValidator('param', Type.Object({ booking_id: Type.String() })),
    tbValidator('json', UpdateBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:booking_id/cancel',
    tbValidator('param', Type.Object({ booking_id: Type.String() })),
    tbValidator('json', CancelBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cards',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        customer_id: Type.Optional(Type.String()),
        include_disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        reference_id: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/cards', tbValidator('json', CreateCardRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/cards/:card_id',
    tbValidator('param', Type.Object({ card_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/cards/:card_id/disable',
    tbValidator('param', Type.Object({ card_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts',
    tbValidator(
      'query',
      Type.Object({
        location_id: Type.String(),
        sort_order: Type.Optional(Type.String()),
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id',
    tbValidator('param', Type.Object({ shift_id: Type.String() })),
    tbValidator('query', Type.Object({ location_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id/events',
    tbValidator('param', Type.Object({ shift_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        location_id: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-delete',
    tbValidator('json', BatchDeleteCatalogObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-retrieve',
    tbValidator('json', BatchRetrieveCatalogObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-upsert',
    tbValidator('json', BatchUpsertCatalogObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/catalog/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/catalog/list',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        types: Type.Optional(Type.String()),
        catalog_version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/catalog/object', tbValidator('json', UpsertCatalogObjectRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/catalog/object/:object_id',
    tbValidator('param', Type.Object({ object_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_related_objects: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        catalog_version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/object/:object_id',
    tbValidator('param', Type.Object({ object_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/catalog/search', tbValidator('json', SearchCatalogObjectsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/catalog/search-catalog-items',
    tbValidator('json', SearchCatalogItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/update-item-modifier-lists',
    tbValidator('json', UpdateItemModifierListsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/update-item-taxes',
    tbValidator('json', UpdateItemTaxesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_field: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers', tbValidator('json', CreateCustomerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/groups',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers/groups', tbValidator('json', CreateCustomerGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator('json', UpdateCustomerGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers/search', tbValidator('json', SearchCustomersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/segments',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/segments/:segment_id',
    tbValidator('param', Type.Object({ segment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customer_id',
    tbValidator('param', Type.Object({ customer_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id',
    tbValidator('param', Type.Object({ customer_id: Type.String() })),
    tbValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id',
    tbValidator('param', Type.Object({ customer_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customer_id/cards',
    tbValidator('param', Type.Object({ customer_id: Type.String() })),
    tbValidator('json', CreateCustomerCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/cards/:card_id',
    tbValidator('param', Type.Object({ customer_id: Type.String(), card_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id/groups/:group_id',
    tbValidator('param', Type.Object({ customer_id: Type.String(), group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/groups/:group_id',
    tbValidator('param', Type.Object({ customer_id: Type.String(), group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/devices/codes',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        product_type: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/devices/codes', tbValidator('json', CreateDeviceCodeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/devices/codes/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/disputes',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        states: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id',
    tbValidator('param', Type.Object({ dispute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/accept',
    tbValidator('param', Type.Object({ dispute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence',
    tbValidator('param', Type.Object({ dispute_id: Type.String() })),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/evidence-text',
    tbValidator('param', Type.Object({ dispute_id: Type.String() })),
    tbValidator('json', CreateDisputeEvidenceTextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    tbValidator('param', Type.Object({ dispute_id: Type.String(), evidence_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    tbValidator('param', Type.Object({ dispute_id: Type.String(), evidence_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/submit-evidence',
    tbValidator('param', Type.Object({ dispute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/employees',
    tbValidator(
      'query',
      Type.Object({
        location_id: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/employees/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/gift-cards',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        customer_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/gift-cards', tbValidator('json', CreateGiftCardRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/gift-cards/activities',
    tbValidator(
      'query',
      Type.Object({
        gift_card_id: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/activities',
    tbValidator('json', CreateGiftCardActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/from-gan',
    tbValidator('json', RetrieveGiftCardFromGANRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/from-nonce',
    tbValidator('json', RetrieveGiftCardFromNonceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/link-customer',
    tbValidator('param', Type.Object({ gift_card_id: Type.String() })),
    tbValidator('json', LinkCustomerToGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/unlink-customer',
    tbValidator('param', Type.Object({ gift_card_id: Type.String() })),
    tbValidator('json', UnlinkCustomerFromGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/gift-cards/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/inventory/adjustment/:adjustment_id',
    tbValidator('param', Type.Object({ adjustment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/adjustments/:adjustment_id',
    tbValidator('param', Type.Object({ adjustment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-change',
    tbValidator('json', BatchChangeInventoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-retrieve-changes',
    tbValidator('json', BatchRetrieveInventoryChangesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-retrieve-counts',
    tbValidator('json', BatchRetrieveInventoryCountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/changes/batch-create',
    tbValidator('json', BatchChangeInventoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/changes/batch-retrieve',
    tbValidator('json', BatchRetrieveInventoryChangesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/counts/batch-retrieve',
    tbValidator('json', BatchRetrieveInventoryCountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-count/:physical_count_id',
    tbValidator('param', Type.Object({ physical_count_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-counts/:physical_count_id',
    tbValidator('param', Type.Object({ physical_count_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/transfers/:transfer_id',
    tbValidator('param', Type.Object({ transfer_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id',
    tbValidator('param', Type.Object({ catalog_object_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        location_ids: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id/changes',
    tbValidator('param', Type.Object({ catalog_object_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        location_ids: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    tbValidator(
      'query',
      Type.Object({
        location_id: Type.String(),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoices', tbValidator('json', CreateInvoiceRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/invoices/search', tbValidator('json', SearchInvoicesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoices/:invoice_id',
    tbValidator('param', Type.Object({ invoice_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoices/:invoice_id',
    tbValidator('param', Type.Object({ invoice_id: Type.String() })),
    tbValidator('json', UpdateInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoices/:invoice_id',
    tbValidator('param', Type.Object({ invoice_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/cancel',
    tbValidator('param', Type.Object({ invoice_id: Type.String() })),
    tbValidator('json', CancelInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/publish',
    tbValidator('param', Type.Object({ invoice_id: Type.String() })),
    tbValidator('json', PublishInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/break-types',
    tbValidator(
      'query',
      Type.Object({
        location_id: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/labor/break-types', tbValidator('json', CreateBreakTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/labor/break-types/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/break-types/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateBreakTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/labor/break-types/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/employee-wages',
    tbValidator(
      'query',
      Type.Object({
        employee_id: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/employee-wages/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/labor/shifts', tbValidator('json', CreateShiftRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/labor/shifts/search', tbValidator('json', SearchShiftsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/labor/shifts/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/labor/shifts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateShiftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/labor/shifts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/team-member-wages',
    tbValidator(
      'query',
      Type.Object({
        team_member_id: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/team-member-wages/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/workweek-configs',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/workweek-configs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateWorkweekConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/locations', (c) => { throw new Error('Not implemented') })
  .post('/v2/locations', tbValidator('json', CreateLocationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/:location_id',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/locations/:location_id',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator('json', UpdateLocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/checkouts',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator('json', CreateCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/refunds',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator('json', ChargeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions/:transaction_id',
    tbValidator(
      'param',
      Type.Object({ location_id: Type.String(), transaction_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/capture',
    tbValidator(
      'param',
      Type.Object({ location_id: Type.String(), transaction_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/refund',
    tbValidator(
      'param',
      Type.Object({ location_id: Type.String(), transaction_id: Type.String() }),
    ),
    tbValidator('json', CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/void',
    tbValidator(
      'param',
      Type.Object({ location_id: Type.String(), transaction_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/loyalty/accounts', tbValidator('json', CreateLoyaltyAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/loyalty/accounts/search',
    tbValidator('json', SearchLoyaltyAccountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/accounts/:account_id',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/accumulate',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AccumulateLoyaltyPointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/adjust',
    tbValidator('param', Type.Object({ account_id: Type.String() })),
    tbValidator('json', AdjustLoyaltyPointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/events/search',
    tbValidator('json', SearchLoyaltyEventsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/loyalty/programs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/loyalty/programs/:program_id',
    tbValidator('param', Type.Object({ program_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/programs/:program_id/calculate',
    tbValidator('param', Type.Object({ program_id: Type.String() })),
    tbValidator('json', CalculateLoyaltyPointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/loyalty/rewards', tbValidator('json', CreateLoyaltyRewardRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/loyalty/rewards/search',
    tbValidator('json', SearchLoyaltyRewardsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/rewards/:reward_id',
    tbValidator('param', Type.Object({ reward_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/loyalty/rewards/:reward_id',
    tbValidator('param', Type.Object({ reward_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards/:reward_id/redeem',
    tbValidator('param', Type.Object({ reward_id: Type.String() })),
    tbValidator('json', RedeemLoyaltyRewardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants/:merchant_id',
    tbValidator('param', Type.Object({ merchant_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/orders', tbValidator('json', CreateOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/orders/batch-retrieve',
    tbValidator('json', BatchRetrieveOrdersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/orders/calculate', tbValidator('json', CalculateOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/orders/search', tbValidator('json', SearchOrdersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/orders/:order_id',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/orders/:order_id',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    tbValidator('json', UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/:order_id/pay',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    tbValidator('json', PayOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    tbValidator(
      'query',
      Type.Object({
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        total: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_4: Type.Optional(Type.String()),
        card_brand: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/payments', tbValidator('json', CreatePaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/payments/cancel',
    tbValidator('json', CancelPaymentByIdempotencyKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:payment_id',
    tbValidator('param', Type.Object({ payment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/payments/:payment_id',
    tbValidator('param', Type.Object({ payment_id: Type.String() })),
    tbValidator('json', UpdatePaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/cancel',
    tbValidator('param', Type.Object({ payment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/complete',
    tbValidator('param', Type.Object({ payment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    tbValidator(
      'query',
      Type.Object({
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        sort_order: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        source_type: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/refunds', tbValidator('json', RefundPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/refunds/:refund_id',
    tbValidator('param', Type.Object({ refund_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/sites', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/sites/:site_id/snippet',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sites/:site_id/snippet',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    tbValidator('json', UpsertSnippetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sites/:site_id/snippet',
    tbValidator('param', Type.Object({ site_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/subscriptions', tbValidator('json', CreateSubscriptionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/subscriptions/search',
    tbValidator('json', SearchSubscriptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/subscriptions/:subscription_id',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator('json', UpdateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/cancel',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id/events',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/resume',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/team-members', tbValidator('json', CreateTeamMemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/team-members/bulk-create',
    tbValidator('json', BulkCreateTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members/bulk-update',
    tbValidator('json', BulkUpdateTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/team-members/search', tbValidator('json', SearchTeamMembersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/team-members/:team_member_id',
    tbValidator('param', Type.Object({ team_member_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id',
    tbValidator('param', Type.Object({ team_member_id: Type.String() })),
    tbValidator('json', UpdateTeamMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/team-members/:team_member_id/wage-setting',
    tbValidator('param', Type.Object({ team_member_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id/wage-setting',
    tbValidator('param', Type.Object({ team_member_id: Type.String() })),
    tbValidator('json', UpdateWageSettingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts',
    tbValidator('json', CreateTerminalCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/search',
    tbValidator('json', SearchTerminalCheckoutsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/checkouts/:checkout_id',
    tbValidator('param', Type.Object({ checkout_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/:checkout_id/cancel',
    tbValidator('param', Type.Object({ checkout_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/terminals/refunds', tbValidator('json', CreateTerminalRefundRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/terminals/refunds/search',
    tbValidator('json', SearchTerminalRefundsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/refunds/:terminal_refund_id',
    tbValidator('param', Type.Object({ terminal_refund_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds/:terminal_refund_id/cancel',
    tbValidator('param', Type.Object({ terminal_refund_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
