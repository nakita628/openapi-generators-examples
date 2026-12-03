import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        location_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/by-v1-id/:v1_bank_account_id',
    sValidator('param', z.object({ v1_bank_account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/:bank_account_id',
    sValidator('param', z.object({ bank_account_id: z.string() })),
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
      z.object({
        bookable_only: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/team-member-booking-profiles/:team_member_id',
    sValidator('param', z.object({ team_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:booking_id',
    sValidator('param', z.object({ booking_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/bookings/:booking_id',
    sValidator('param', z.object({ booking_id: z.string() })),
    sValidator('json', UpdateBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:booking_id/cancel',
    sValidator('param', z.object({ booking_id: z.string() })),
    sValidator('json', CancelBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cards',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        customer_id: z.string().exactOptional(),
        include_disabled: z.stringbool().exactOptional(),
        reference_id: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/cards', sValidator('json', CreateCardRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/cards/:card_id', sValidator('param', z.object({ card_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/cards/:card_id/disable',
    sValidator('param', z.object({ card_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts',
    sValidator(
      'query',
      z.object({
        location_id: z.string(),
        sort_order: z.string().exactOptional(),
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id',
    sValidator('param', z.object({ shift_id: z.string() })),
    sValidator('query', z.object({ location_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id/events',
    sValidator('param', z.object({ shift_id: z.string() })),
    sValidator(
      'query',
      z.object({
        location_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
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
      z.object({
        cursor: z.string().exactOptional(),
        types: z.string().exactOptional(),
        catalog_version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/catalog/object', sValidator('json', UpsertCatalogObjectRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/catalog/object/:object_id',
    sValidator('param', z.object({ object_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_related_objects: z.stringbool().exactOptional(),
        catalog_version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/object/:object_id',
    sValidator('param', z.object({ object_id: z.string() })),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort_field: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers', sValidator('json', CreateCustomerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/groups',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers/groups', sValidator('json', CreateCustomerGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/groups/:group_id',
    sValidator('param', z.object({ group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/groups/:group_id',
    sValidator('param', z.object({ group_id: z.string() })),
    sValidator('json', UpdateCustomerGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/groups/:group_id',
    sValidator('param', z.object({ group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers/search', sValidator('json', SearchCustomersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/segments',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/segments/:segment_id',
    sValidator('param', z.object({ segment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customer_id',
    sValidator('param', z.object({ customer_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id',
    sValidator('param', z.object({ customer_id: z.string() })),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id',
    sValidator('param', z.object({ customer_id: z.string() })),
    sValidator('query', z.object({ version: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customer_id/cards',
    sValidator('param', z.object({ customer_id: z.string() })),
    sValidator('json', CreateCustomerCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/cards/:card_id',
    sValidator('param', z.object({ customer_id: z.string(), card_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id/groups/:group_id',
    sValidator('param', z.object({ customer_id: z.string(), group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/groups/:group_id',
    sValidator('param', z.object({ customer_id: z.string(), group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/devices/codes',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        product_type: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/devices/codes', sValidator('json', CreateDeviceCodeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/devices/codes/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/disputes',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        states: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id',
    sValidator('param', z.object({ dispute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/accept',
    sValidator('param', z.object({ dispute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence',
    sValidator('param', z.object({ dispute_id: z.string() })),
    sValidator('query', z.object({ cursor: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/evidence-text',
    sValidator('param', z.object({ dispute_id: z.string() })),
    sValidator('json', CreateDisputeEvidenceTextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    sValidator('param', z.object({ dispute_id: z.string(), evidence_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    sValidator('param', z.object({ dispute_id: z.string(), evidence_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/submit-evidence',
    sValidator('param', z.object({ dispute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/employees',
    sValidator(
      'query',
      z.object({
        location_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/employees/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/gift-cards',
    sValidator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        state: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        customer_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/gift-cards', sValidator('json', CreateGiftCardRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/gift-cards/activities',
    sValidator(
      'query',
      z.object({
        gift_card_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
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
    sValidator('param', z.object({ gift_card_id: z.string() })),
    sValidator('json', LinkCustomerToGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/unlink-customer',
    sValidator('param', z.object({ gift_card_id: z.string() })),
    sValidator('json', UnlinkCustomerFromGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/gift-cards/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/inventory/adjustment/:adjustment_id',
    sValidator('param', z.object({ adjustment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/adjustments/:adjustment_id',
    sValidator('param', z.object({ adjustment_id: z.string() })),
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
    sValidator('param', z.object({ physical_count_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-counts/:physical_count_id',
    sValidator('param', z.object({ physical_count_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/transfers/:transfer_id',
    sValidator('param', z.object({ transfer_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id',
    sValidator('param', z.object({ catalog_object_id: z.string() })),
    sValidator(
      'query',
      z.object({ location_ids: z.string().exactOptional(), cursor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id/changes',
    sValidator('param', z.object({ catalog_object_id: z.string() })),
    sValidator(
      'query',
      z.object({ location_ids: z.string().exactOptional(), cursor: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    sValidator(
      'query',
      z.object({
        location_id: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoices', sValidator('json', CreateInvoiceRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/invoices/search', sValidator('json', SearchInvoicesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/invoices/:invoice_id',
    sValidator('param', z.object({ invoice_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoices/:invoice_id',
    sValidator('param', z.object({ invoice_id: z.string() })),
    sValidator('json', UpdateInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoices/:invoice_id',
    sValidator('param', z.object({ invoice_id: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/cancel',
    sValidator('param', z.object({ invoice_id: z.string() })),
    sValidator('json', CancelInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/publish',
    sValidator('param', z.object({ invoice_id: z.string() })),
    sValidator('json', PublishInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/break-types',
    sValidator(
      'query',
      z.object({
        location_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/labor/break-types', sValidator('json', CreateBreakTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/labor/break-types/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/labor/break-types/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateBreakTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/labor/break-types/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/labor/employee-wages',
    sValidator(
      'query',
      z.object({
        employee_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/labor/employee-wages/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v2/labor/shifts', sValidator('json', CreateShiftRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/labor/shifts/search', sValidator('json', SearchShiftsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/labor/shifts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/labor/shifts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateShiftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/labor/shifts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/labor/team-member-wages',
    sValidator(
      'query',
      z.object({
        team_member_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/team-member-wages/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/workweek-configs',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/workweek-configs/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateWorkweekConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/locations', (c) => { throw new Error('Not implemented') })
  .post('/v2/locations', sValidator('json', CreateLocationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/:location_id',
    sValidator('param', z.object({ location_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/locations/:location_id',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator('json', UpdateLocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/checkouts',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator('json', CreateCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/refunds',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator(
      'query',
      z.object({
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator(
      'query',
      z.object({
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator('json', ChargeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions/:transaction_id',
    sValidator('param', z.object({ location_id: z.string(), transaction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/capture',
    sValidator('param', z.object({ location_id: z.string(), transaction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/refund',
    sValidator('param', z.object({ location_id: z.string(), transaction_id: z.string() })),
    sValidator('json', CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/void',
    sValidator('param', z.object({ location_id: z.string(), transaction_id: z.string() })),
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
    sValidator('param', z.object({ account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/accumulate',
    sValidator('param', z.object({ account_id: z.string() })),
    sValidator('json', AccumulateLoyaltyPointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/adjust',
    sValidator('param', z.object({ account_id: z.string() })),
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
    sValidator('param', z.object({ program_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/programs/:program_id/calculate',
    sValidator('param', z.object({ program_id: z.string() })),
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
    sValidator('param', z.object({ reward_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/loyalty/rewards/:reward_id',
    sValidator('param', z.object({ reward_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards/:reward_id/redeem',
    sValidator('param', z.object({ reward_id: z.string() })),
    sValidator('json', RedeemLoyaltyRewardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants',
    sValidator(
      'query',
      z.object({
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants/:merchant_id',
    sValidator('param', z.object({ merchant_id: z.string() })),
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
  .get('/v2/orders/:order_id', sValidator('param', z.object({ order_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/orders/:order_id',
    sValidator('param', z.object({ order_id: z.string() })),
    sValidator('json', UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/:order_id/pay',
    sValidator('param', z.object({ order_id: z.string() })),
    sValidator('json', PayOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    sValidator(
      'query',
      z.object({
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        total: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        last_4: z.string().exactOptional(),
        card_brand: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    sValidator('param', z.object({ payment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/payments/:payment_id',
    sValidator('param', z.object({ payment_id: z.string() })),
    sValidator('json', UpdatePaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/cancel',
    sValidator('param', z.object({ payment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/complete',
    sValidator('param', z.object({ payment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    sValidator(
      'query',
      z.object({
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        source_type: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/refunds', sValidator('json', RefundPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/refunds/:refund_id',
    sValidator('param', z.object({ refund_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/sites', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/sites/:site_id/snippet',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sites/:site_id/snippet',
    sValidator('param', z.object({ site_id: z.string() })),
    sValidator('json', UpsertSnippetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sites/:site_id/snippet',
    sValidator('param', z.object({ site_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/subscriptions', sValidator('json', CreateSubscriptionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/subscriptions/search', sValidator('json', SearchSubscriptionsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/subscriptions/:subscription_id',
    sValidator('param', z.object({ subscription_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/subscriptions/:subscription_id',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator('json', UpdateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/cancel',
    sValidator('param', z.object({ subscription_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id/events',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/resume',
    sValidator('param', z.object({ subscription_id: z.string() })),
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
    sValidator('param', z.object({ team_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id',
    sValidator('param', z.object({ team_member_id: z.string() })),
    sValidator('json', UpdateTeamMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/team-members/:team_member_id/wage-setting',
    sValidator('param', z.object({ team_member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id/wage-setting',
    sValidator('param', z.object({ team_member_id: z.string() })),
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
    sValidator('param', z.object({ checkout_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/:checkout_id/cancel',
    sValidator('param', z.object({ checkout_id: z.string() })),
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
    sValidator('param', z.object({ terminal_refund_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds/:terminal_refund_id/cancel',
    sValidator('param', z.object({ terminal_refund_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
