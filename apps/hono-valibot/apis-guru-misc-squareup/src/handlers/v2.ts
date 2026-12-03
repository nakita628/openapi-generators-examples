import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .post('/v2/apple-pay/domains', sValidator('json', RegisterDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/bank-accounts',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          location_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/by-v1-id/:v1_bank_account_id',
    sValidator('param', v.object({ v1_bank_account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/:bank_account_id',
    sValidator('param', v.object({ bank_account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/bookings', sValidator('json', CreateBookingRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/bookings/availability/search',
    sValidator('json', SearchAvailabilityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/bookings/business-booking-profile', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/bookings/team-member-booking-profiles',
    sValidator(
      'query',
      v.partial(
        v.object({
          bookable_only: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          location_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/team-member-booking-profiles/:team_member_id',
    sValidator('param', v.object({ team_member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:booking_id',
    sValidator('param', v.object({ booking_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/bookings/:booking_id',
    sValidator('param', v.object({ booking_id: v.string() })),
    sValidator('json', UpdateBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:booking_id/cancel',
    sValidator('param', v.object({ booking_id: v.string() })),
    sValidator('json', CancelBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cards',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          customer_id: v.string(),
          include_disabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          reference_id: v.string(),
          sort_order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/cards', sValidator('json', CreateCardRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/cards/:card_id', sValidator('param', v.object({ card_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/cards/:card_id/disable',
    sValidator('param', v.object({ card_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts',
    sValidator(
      'query',
      v.object({
        location_id: v.string(),
        sort_order: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id',
    sValidator('param', v.object({ shift_id: v.string() })),
    sValidator('query', v.object({ location_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id/events',
    sValidator('param', v.object({ shift_id: v.string() })),
    sValidator(
      'query',
      v.object({
        location_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-delete',
    sValidator('json', BatchDeleteCatalogObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-retrieve',
    sValidator('json', BatchRetrieveCatalogObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-upsert',
    sValidator('json', BatchUpsertCatalogObjectsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/catalog/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/catalog/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          types: v.string(),
          catalog_version: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/catalog/object', sValidator('json', UpsertCatalogObjectRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/catalog/object/:object_id',
    sValidator('param', v.object({ object_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_related_objects: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          catalog_version: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/object/:object_id',
    sValidator('param', v.object({ object_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/catalog/search', sValidator('json', SearchCatalogObjectsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/catalog/search-catalog-items',
    sValidator('json', SearchCatalogItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/update-item-modifier-lists',
    sValidator('json', UpdateItemModifierListsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/update-item-taxes',
    sValidator('json', UpdateItemTaxesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort_field: v.string(),
          sort_order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers', sValidator('json', CreateCustomerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/groups',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers/groups', sValidator('json', CreateCustomerGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/groups/:group_id',
    sValidator('param', v.object({ group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/groups/:group_id',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator('json', UpdateCustomerGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/groups/:group_id',
    sValidator('param', v.object({ group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers/search', sValidator('json', SearchCustomersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/segments',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/segments/:segment_id',
    sValidator('param', v.object({ segment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customer_id',
    sValidator('param', v.object({ customer_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id',
    sValidator('param', v.object({ customer_id: v.string() })),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id',
    sValidator('param', v.object({ customer_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customer_id/cards',
    sValidator('param', v.object({ customer_id: v.string() })),
    sValidator('json', CreateCustomerCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/cards/:card_id',
    sValidator('param', v.object({ customer_id: v.string(), card_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id/groups/:group_id',
    sValidator('param', v.object({ customer_id: v.string(), group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/groups/:group_id',
    sValidator('param', v.object({ customer_id: v.string(), group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/devices/codes',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          location_id: v.string(),
          product_type: v.string(),
          status: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/devices/codes', sValidator('json', CreateDeviceCodeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/devices/codes/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/disputes',
    sValidator(
      'query',
      v.partial(v.object({ cursor: v.string(), states: v.string(), location_id: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id',
    sValidator('param', v.object({ dispute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/accept',
    sValidator('param', v.object({ dispute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence',
    sValidator('param', v.object({ dispute_id: v.string() })),
    sValidator('query', v.partial(v.object({ cursor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/evidence-text',
    sValidator('param', v.object({ dispute_id: v.string() })),
    sValidator('json', CreateDisputeEvidenceTextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    sValidator('param', v.object({ dispute_id: v.string(), evidence_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    sValidator('param', v.object({ dispute_id: v.string(), evidence_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/submit-evidence',
    sValidator('param', v.object({ dispute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/employees',
    sValidator(
      'query',
      v.partial(
        v.object({
          location_id: v.string(),
          status: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/employees/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/gift-cards',
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.string(),
          state: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          customer_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/gift-cards', sValidator('json', CreateGiftCardRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/gift-cards/activities',
    sValidator(
      'query',
      v.partial(
        v.object({
          gift_card_id: v.string(),
          type: v.string(),
          location_id: v.string(),
          begin_time: v.string(),
          end_time: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          sort_order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/activities',
    sValidator('json', CreateGiftCardActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/from-gan',
    sValidator('json', RetrieveGiftCardFromGANRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/from-nonce',
    sValidator('json', RetrieveGiftCardFromNonceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/link-customer',
    sValidator('param', v.object({ gift_card_id: v.string() })),
    sValidator('json', LinkCustomerToGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/unlink-customer',
    sValidator('param', v.object({ gift_card_id: v.string() })),
    sValidator('json', UnlinkCustomerFromGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/gift-cards/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/inventory/adjustment/:adjustment_id',
    sValidator('param', v.object({ adjustment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/adjustments/:adjustment_id',
    sValidator('param', v.object({ adjustment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-change',
    sValidator('json', BatchChangeInventoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-retrieve-changes',
    sValidator('json', BatchRetrieveInventoryChangesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-retrieve-counts',
    sValidator('json', BatchRetrieveInventoryCountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/changes/batch-create',
    sValidator('json', BatchChangeInventoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/changes/batch-retrieve',
    sValidator('json', BatchRetrieveInventoryChangesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/counts/batch-retrieve',
    sValidator('json', BatchRetrieveInventoryCountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-count/:physical_count_id',
    sValidator('param', v.object({ physical_count_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-counts/:physical_count_id',
    sValidator('param', v.object({ physical_count_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/transfers/:transfer_id',
    sValidator('param', v.object({ transfer_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id',
    sValidator('param', v.object({ catalog_object_id: v.string() })),
    sValidator('query', v.partial(v.object({ location_ids: v.string(), cursor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id/changes',
    sValidator('param', v.object({ catalog_object_id: v.string() })),
    sValidator('query', v.partial(v.object({ location_ids: v.string(), cursor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    sValidator(
      'query',
      v.object({
        location_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoices', sValidator('json', CreateInvoiceRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/invoices/search', sValidator('json', SearchInvoicesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoices/:invoice_id',
    sValidator('param', v.object({ invoice_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoices/:invoice_id',
    sValidator('param', v.object({ invoice_id: v.string() })),
    sValidator('json', UpdateInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoices/:invoice_id',
    sValidator('param', v.object({ invoice_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/cancel',
    sValidator('param', v.object({ invoice_id: v.string() })),
    sValidator('json', CancelInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/publish',
    sValidator('param', v.object({ invoice_id: v.string() })),
    sValidator('json', PublishInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/break-types',
    sValidator(
      'query',
      v.partial(
        v.object({
          location_id: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/labor/break-types', sValidator('json', CreateBreakTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/labor/break-types/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/labor/break-types/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateBreakTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/labor/break-types/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/labor/employee-wages',
    sValidator(
      'query',
      v.partial(
        v.object({
          employee_id: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/labor/employee-wages/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v2/labor/shifts', sValidator('json', CreateShiftRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/labor/shifts/search', sValidator('json', SearchShiftsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/labor/shifts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/labor/shifts/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateShiftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/labor/shifts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/labor/team-member-wages',
    sValidator(
      'query',
      v.partial(
        v.object({
          team_member_id: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/team-member-wages/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/workweek-configs',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/workweek-configs/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateWorkweekConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/locations', (c) => { throw new Error('Not implemented') })
  .post('/v2/locations', sValidator('json', CreateLocationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/:location_id',
    sValidator('param', v.object({ location_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/locations/:location_id',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator('json', UpdateLocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/checkouts',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator('json', CreateCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/refunds',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          begin_time: v.string(),
          end_time: v.string(),
          sort_order: v.string(),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          begin_time: v.string(),
          end_time: v.string(),
          sort_order: v.string(),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator('json', ChargeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions/:transaction_id',
    sValidator('param', v.object({ location_id: v.string(), transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/capture',
    sValidator('param', v.object({ location_id: v.string(), transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/refund',
    sValidator('param', v.object({ location_id: v.string(), transaction_id: v.string() })),
    sValidator('json', CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/void',
    sValidator('param', v.object({ location_id: v.string(), transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/loyalty/accounts', sValidator('json', CreateLoyaltyAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/loyalty/accounts/search',
    sValidator('json', SearchLoyaltyAccountsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/accounts/:account_id',
    sValidator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/accumulate',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', AccumulateLoyaltyPointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/adjust',
    sValidator('param', v.object({ account_id: v.string() })),
    sValidator('json', AdjustLoyaltyPointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/events/search',
    sValidator('json', SearchLoyaltyEventsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/loyalty/programs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/loyalty/programs/:program_id',
    sValidator('param', v.object({ program_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/programs/:program_id/calculate',
    sValidator('param', v.object({ program_id: v.string() })),
    sValidator('json', CalculateLoyaltyPointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/loyalty/rewards', sValidator('json', CreateLoyaltyRewardRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/loyalty/rewards/search',
    sValidator('json', SearchLoyaltyRewardsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/rewards/:reward_id',
    sValidator('param', v.object({ reward_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/loyalty/rewards/:reward_id',
    sValidator('param', v.object({ reward_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards/:reward_id/redeem',
    sValidator('param', v.object({ reward_id: v.string() })),
    sValidator('json', RedeemLoyaltyRewardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants/:merchant_id',
    sValidator('param', v.object({ merchant_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/orders', sValidator('json', CreateOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/orders/batch-retrieve',
    sValidator('json', BatchRetrieveOrdersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/orders/calculate', sValidator('json', CalculateOrderRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/orders/search', sValidator('json', SearchOrdersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/orders/:order_id', sValidator('param', v.object({ order_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/orders/:order_id',
    sValidator('param', v.object({ order_id: v.string() })),
    sValidator('json', UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/:order_id/pay',
    sValidator('param', v.object({ order_id: v.string() })),
    sValidator('json', PayOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    sValidator(
      'query',
      v.partial(
        v.object({
          begin_time: v.string(),
          end_time: v.string(),
          sort_order: v.string(),
          cursor: v.string(),
          location_id: v.string(),
          total: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          last_4: v.string(),
          card_brand: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/payments', sValidator('json', CreatePaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/payments/cancel',
    sValidator('json', CancelPaymentByIdempotencyKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:payment_id',
    sValidator('param', v.object({ payment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/payments/:payment_id',
    sValidator('param', v.object({ payment_id: v.string() })),
    sValidator('json', UpdatePaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/cancel',
    sValidator('param', v.object({ payment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/complete',
    sValidator('param', v.object({ payment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    sValidator(
      'query',
      v.partial(
        v.object({
          begin_time: v.string(),
          end_time: v.string(),
          sort_order: v.string(),
          cursor: v.string(),
          location_id: v.string(),
          status: v.string(),
          source_type: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/refunds', sValidator('json', RefundPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/refunds/:refund_id',
    sValidator('param', v.object({ refund_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/sites', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/sites/:site_id/snippet',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sites/:site_id/snippet',
    sValidator('param', v.object({ site_id: v.string() })),
    sValidator('json', UpsertSnippetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sites/:site_id/snippet',
    sValidator('param', v.object({ site_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/subscriptions', sValidator('json', CreateSubscriptionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/subscriptions/search', sValidator('json', SearchSubscriptionsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/subscriptions/:subscription_id',
    sValidator('param', v.object({ subscription_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/subscriptions/:subscription_id',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator('json', UpdateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/cancel',
    sValidator('param', v.object({ subscription_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id/events',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/resume',
    sValidator('param', v.object({ subscription_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/team-members', sValidator('json', CreateTeamMemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/team-members/bulk-create',
    sValidator('json', BulkCreateTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members/bulk-update',
    sValidator('json', BulkUpdateTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/team-members/search', sValidator('json', SearchTeamMembersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/team-members/:team_member_id',
    sValidator('param', v.object({ team_member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id',
    sValidator('param', v.object({ team_member_id: v.string() })),
    sValidator('json', UpdateTeamMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/team-members/:team_member_id/wage-setting',
    sValidator('param', v.object({ team_member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id/wage-setting',
    sValidator('param', v.object({ team_member_id: v.string() })),
    sValidator('json', UpdateWageSettingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts',
    sValidator('json', CreateTerminalCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/search',
    sValidator('json', SearchTerminalCheckoutsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/checkouts/:checkout_id',
    sValidator('param', v.object({ checkout_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/:checkout_id/cancel',
    sValidator('param', v.object({ checkout_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/terminals/refunds', sValidator('json', CreateTerminalRefundRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/terminals/refunds/search',
    sValidator('json', SearchTerminalRefundsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/refunds/:terminal_refund_id',
    sValidator('param', v.object({ terminal_refund_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds/:terminal_refund_id/cancel',
    sValidator('param', v.object({ terminal_refund_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
