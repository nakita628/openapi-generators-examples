import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'location_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/by-v1-id/:v1_bank_account_id',
    sValidator('param', type({ v1_bank_account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/:bank_account_id',
    sValidator('param', type({ bank_account_id: 'string' })),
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
      type({
        'bookable_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'location_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/team-member-booking-profiles/:team_member_id',
    sValidator('param', type({ team_member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/bookings/:booking_id', sValidator('param', type({ booking_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/bookings/:booking_id',
    sValidator('param', type({ booking_id: 'string' })),
    sValidator('json', UpdateBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:booking_id/cancel',
    sValidator('param', type({ booking_id: 'string' })),
    sValidator('json', CancelBookingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cards',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'customer_id?': 'string',
        'include_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reference_id?': 'string',
        'sort_order?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/cards', sValidator('json', CreateCardRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/cards/:card_id', sValidator('param', type({ card_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v2/cards/:card_id/disable', sValidator('param', type({ card_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/cash-drawers/shifts',
    sValidator(
      'query',
      type({
        location_id: 'string',
        'sort_order?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id',
    sValidator('param', type({ shift_id: 'string' })),
    sValidator('query', type({ location_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id/events',
    sValidator('param', type({ shift_id: 'string' })),
    sValidator(
      'query',
      type({
        location_id: 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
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
      type({
        'cursor?': 'string',
        'types?': 'string',
        'catalog_version?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/catalog/object', sValidator('json', UpsertCatalogObjectRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/catalog/object/:object_id',
    sValidator('param', type({ object_id: 'string' })),
    sValidator(
      'query',
      type({
        'include_related_objects?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'catalog_version?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/object/:object_id',
    sValidator('param', type({ object_id: 'string' })),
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
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort_field?': 'string',
        'sort_order?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers', sValidator('json', CreateCustomerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/groups',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers/groups', sValidator('json', CreateCustomerGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/groups/:group_id',
    sValidator('param', type({ group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/groups/:group_id',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('json', UpdateCustomerGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/groups/:group_id',
    sValidator('param', type({ group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/customers/search', sValidator('json', SearchCustomersRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customers/segments',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/segments/:segment_id',
    sValidator('param', type({ segment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customer_id',
    sValidator('param', type({ customer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id',
    sValidator('param', type({ customer_id: 'string' })),
    sValidator('json', UpdateCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id',
    sValidator('param', type({ customer_id: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customer_id/cards',
    sValidator('param', type({ customer_id: 'string' })),
    sValidator('json', CreateCustomerCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/cards/:card_id',
    sValidator('param', type({ customer_id: 'string', card_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id/groups/:group_id',
    sValidator('param', type({ customer_id: 'string', group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/groups/:group_id',
    sValidator('param', type({ customer_id: 'string', group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/devices/codes',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'location_id?': 'string',
        'product_type?': 'string',
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/devices/codes', sValidator('json', CreateDeviceCodeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/devices/codes/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/disputes',
    sValidator(
      'query',
      type({ 'cursor?': 'string', 'states?': 'string', 'location_id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/disputes/:dispute_id', sValidator('param', type({ dispute_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/disputes/:dispute_id/accept',
    sValidator('param', type({ dispute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence',
    sValidator('param', type({ dispute_id: 'string' })),
    sValidator('query', type({ 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/evidence-text',
    sValidator('param', type({ dispute_id: 'string' })),
    sValidator('json', CreateDisputeEvidenceTextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    sValidator('param', type({ dispute_id: 'string', evidence_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    sValidator('param', type({ dispute_id: 'string', evidence_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/submit-evidence',
    sValidator('param', type({ dispute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/employees',
    sValidator(
      'query',
      type({
        'location_id?': 'string',
        'status?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/employees/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/gift-cards',
    sValidator(
      'query',
      type({
        'type?': 'string',
        'state?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'customer_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/gift-cards', sValidator('json', CreateGiftCardRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/gift-cards/activities',
    sValidator(
      'query',
      type({
        'gift_card_id?': 'string',
        'type?': 'string',
        'location_id?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'sort_order?': 'string',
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
    sValidator('param', type({ gift_card_id: 'string' })),
    sValidator('json', LinkCustomerToGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/unlink-customer',
    sValidator('param', type({ gift_card_id: 'string' })),
    sValidator('json', UnlinkCustomerFromGiftCardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/gift-cards/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/inventory/adjustment/:adjustment_id',
    sValidator('param', type({ adjustment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/adjustments/:adjustment_id',
    sValidator('param', type({ adjustment_id: 'string' })),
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
    sValidator('param', type({ physical_count_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-counts/:physical_count_id',
    sValidator('param', type({ physical_count_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/transfers/:transfer_id',
    sValidator('param', type({ transfer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id',
    sValidator('param', type({ catalog_object_id: 'string' })),
    sValidator('query', type({ 'location_ids?': 'string', 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id/changes',
    sValidator('param', type({ catalog_object_id: 'string' })),
    sValidator('query', type({ 'location_ids?': 'string', 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    sValidator(
      'query',
      type({
        location_id: 'string',
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/invoices', sValidator('json', CreateInvoiceRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/invoices/search', sValidator('json', SearchInvoicesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/invoices/:invoice_id', sValidator('param', type({ invoice_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/invoices/:invoice_id',
    sValidator('param', type({ invoice_id: 'string' })),
    sValidator('json', UpdateInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoices/:invoice_id',
    sValidator('param', type({ invoice_id: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/cancel',
    sValidator('param', type({ invoice_id: 'string' })),
    sValidator('json', CancelInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/publish',
    sValidator('param', type({ invoice_id: 'string' })),
    sValidator('json', PublishInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/break-types',
    sValidator(
      'query',
      type({
        'location_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/labor/break-types', sValidator('json', CreateBreakTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/labor/break-types/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/labor/break-types/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateBreakTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/labor/break-types/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/labor/employee-wages',
    sValidator(
      'query',
      type({
        'employee_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/labor/employee-wages/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v2/labor/shifts', sValidator('json', CreateShiftRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/labor/shifts/search', sValidator('json', SearchShiftsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/labor/shifts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/labor/shifts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateShiftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/labor/shifts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/labor/team-member-wages',
    sValidator(
      'query',
      type({
        'team_member_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/labor/team-member-wages/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/labor/workweek-configs',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/workweek-configs/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateWorkweekConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/locations', (c) => { throw new Error('Not implemented') })
  .post('/v2/locations', sValidator('json', CreateLocationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/locations/:location_id',
    sValidator('param', type({ location_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/locations/:location_id',
    sValidator('param', type({ location_id: 'string' })),
    sValidator('json', UpdateLocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/checkouts',
    sValidator('param', type({ location_id: 'string' })),
    sValidator('json', CreateCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/refunds',
    sValidator('param', type({ location_id: 'string' })),
    sValidator(
      'query',
      type({
        'begin_time?': 'string',
        'end_time?': 'string',
        'sort_order?': 'string',
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions',
    sValidator('param', type({ location_id: 'string' })),
    sValidator(
      'query',
      type({
        'begin_time?': 'string',
        'end_time?': 'string',
        'sort_order?': 'string',
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions',
    sValidator('param', type({ location_id: 'string' })),
    sValidator('json', ChargeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions/:transaction_id',
    sValidator('param', type({ location_id: 'string', transaction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/capture',
    sValidator('param', type({ location_id: 'string', transaction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/refund',
    sValidator('param', type({ location_id: 'string', transaction_id: 'string' })),
    sValidator('json', CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/void',
    sValidator('param', type({ location_id: 'string', transaction_id: 'string' })),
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
    sValidator('param', type({ account_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/accumulate',
    sValidator('param', type({ account_id: 'string' })),
    sValidator('json', AccumulateLoyaltyPointsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/adjust',
    sValidator('param', type({ account_id: 'string' })),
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
    sValidator('param', type({ program_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/programs/:program_id/calculate',
    sValidator('param', type({ program_id: 'string' })),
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
    sValidator('param', type({ reward_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/loyalty/rewards/:reward_id',
    sValidator('param', type({ reward_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards/:reward_id/redeem',
    sValidator('param', type({ reward_id: 'string' })),
    sValidator('json', RedeemLoyaltyRewardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants',
    sValidator(
      'query',
      type({
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants/:merchant_id',
    sValidator('param', type({ merchant_id: 'string' })),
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
  .get('/v2/orders/:order_id', sValidator('param', type({ order_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/orders/:order_id',
    sValidator('param', type({ order_id: 'string' })),
    sValidator('json', UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/:order_id/pay',
    sValidator('param', type({ order_id: 'string' })),
    sValidator('json', PayOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    sValidator(
      'query',
      type({
        'begin_time?': 'string',
        'end_time?': 'string',
        'sort_order?': 'string',
        'cursor?': 'string',
        'location_id?': 'string',
        'total?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_4?': 'string',
        'card_brand?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
  .get('/v2/payments/:payment_id', sValidator('param', type({ payment_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/payments/:payment_id',
    sValidator('param', type({ payment_id: 'string' })),
    sValidator('json', UpdatePaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/cancel',
    sValidator('param', type({ payment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/complete',
    sValidator('param', type({ payment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    sValidator(
      'query',
      type({
        'begin_time?': 'string',
        'end_time?': 'string',
        'sort_order?': 'string',
        'cursor?': 'string',
        'location_id?': 'string',
        'status?': 'string',
        'source_type?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/refunds', sValidator('json', RefundPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/refunds/:refund_id', sValidator('param', type({ refund_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/sites', (c) => { throw new Error('Not implemented') })
  .get('/v2/sites/:site_id/snippet', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/sites/:site_id/snippet',
    sValidator('param', type({ site_id: 'string' })),
    sValidator('json', UpsertSnippetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/sites/:site_id/snippet', sValidator('param', type({ site_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v2/subscriptions', sValidator('json', CreateSubscriptionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/subscriptions/search', sValidator('json', SearchSubscriptionsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/subscriptions/:subscription_id',
    sValidator('param', type({ subscription_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/subscriptions/:subscription_id',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator('json', UpdateSubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/cancel',
    sValidator('param', type({ subscription_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id/events',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/resume',
    sValidator('param', type({ subscription_id: 'string' })),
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
    sValidator('param', type({ team_member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id',
    sValidator('param', type({ team_member_id: 'string' })),
    sValidator('json', UpdateTeamMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/team-members/:team_member_id/wage-setting',
    sValidator('param', type({ team_member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id/wage-setting',
    sValidator('param', type({ team_member_id: 'string' })),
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
    sValidator('param', type({ checkout_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/:checkout_id/cancel',
    sValidator('param', type({ checkout_id: 'string' })),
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
    sValidator('param', type({ terminal_refund_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds/:terminal_refund_id/cancel',
    sValidator('param', type({ terminal_refund_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
