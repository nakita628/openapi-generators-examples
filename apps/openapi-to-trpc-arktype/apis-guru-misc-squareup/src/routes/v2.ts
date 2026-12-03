import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptDisputeResponseSchema,
  AccumulateLoyaltyPointsResponseSchema,
  AddGroupToCustomerResponseSchema,
  AdditionalRecipientSchema,
  AddressSchema,
  AdjustLoyaltyPointsResponseSchema,
  BatchChangeInventoryRequestSchema,
  BatchChangeInventoryResponseSchema,
  BatchDeleteCatalogObjectsRequestSchema,
  BatchDeleteCatalogObjectsResponseSchema,
  BatchRetrieveCatalogObjectsRequestSchema,
  BatchRetrieveCatalogObjectsResponseSchema,
  BatchRetrieveInventoryChangesRequestSchema,
  BatchRetrieveInventoryChangesResponseSchema,
  BatchRetrieveInventoryCountsRequestSchema,
  BatchRetrieveInventoryCountsResponseSchema,
  BatchRetrieveOrdersRequestSchema,
  BatchRetrieveOrdersResponseSchema,
  BatchUpsertCatalogObjectsRequestSchema,
  BatchUpsertCatalogObjectsResponseSchema,
  BookingSchema,
  BreakTypeSchema,
  BulkCreateTeamMembersRequestSchema,
  BulkCreateTeamMembersResponseSchema,
  BulkUpdateTeamMembersRequestSchema,
  BulkUpdateTeamMembersResponseSchema,
  CalculateLoyaltyPointsResponseSchema,
  CalculateOrderRequestSchema,
  CalculateOrderResponseSchema,
  CancelBookingResponseSchema,
  CancelInvoiceResponseSchema,
  CancelPaymentByIdempotencyKeyRequestSchema,
  CancelPaymentByIdempotencyKeyResponseSchema,
  CancelPaymentResponseSchema,
  CancelSubscriptionResponseSchema,
  CancelTerminalCheckoutResponseSchema,
  CancelTerminalRefundResponseSchema,
  CaptureTransactionResponseSchema,
  CatalogInfoResponseSchema,
  ChargeRequestAdditionalRecipientSchema,
  ChargeResponseSchema,
  CompletePaymentResponseSchema,
  CreateBookingRequestSchema,
  CreateBookingResponseSchema,
  CreateBreakTypeRequestSchema,
  CreateBreakTypeResponseSchema,
  CreateCardRequestSchema,
  CreateCardResponseSchema,
  CreateCheckoutResponseSchema,
  CreateCustomerCardResponseSchema,
  CreateCustomerGroupRequestSchema,
  CreateCustomerGroupResponseSchema,
  CreateCustomerRequestSchema,
  CreateCustomerResponseSchema,
  CreateDeviceCodeRequestSchema,
  CreateDeviceCodeResponseSchema,
  CreateDisputeEvidenceTextResponseSchema,
  CreateGiftCardActivityRequestSchema,
  CreateGiftCardActivityResponseSchema,
  CreateGiftCardRequestSchema,
  CreateGiftCardResponseSchema,
  CreateInvoiceRequestSchema,
  CreateInvoiceResponseSchema,
  CreateLocationRequestSchema,
  CreateLocationResponseSchema,
  CreateLoyaltyAccountRequestSchema,
  CreateLoyaltyAccountResponseSchema,
  CreateLoyaltyRewardRequestSchema,
  CreateLoyaltyRewardResponseSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
  CreatePaymentRequestSchema,
  CreatePaymentResponseSchema,
  CreateRefundResponseSchema,
  CreateShiftRequestSchema,
  CreateShiftResponseSchema,
  CreateSubscriptionRequestSchema,
  CreateSubscriptionResponseSchema,
  CreateTeamMemberRequestSchema,
  CreateTeamMemberResponseSchema,
  CreateTerminalCheckoutRequestSchema,
  CreateTerminalCheckoutResponseSchema,
  CreateTerminalRefundRequestSchema,
  CreateTerminalRefundResponseSchema,
  CustomerGroupSchema,
  DeleteBreakTypeResponseSchema,
  DeleteCatalogObjectResponseSchema,
  DeleteCustomerCardResponseSchema,
  DeleteCustomerGroupResponseSchema,
  DeleteCustomerResponseSchema,
  DeleteDisputeEvidenceResponseSchema,
  DeleteInvoiceResponseSchema,
  DeleteLoyaltyRewardResponseSchema,
  DeleteShiftResponseSchema,
  DeleteSnippetResponseSchema,
  DisableCardResponseSchema,
  GetBankAccountByV1IdResponseSchema,
  GetBankAccountResponseSchema,
  GetBreakTypeResponseSchema,
  GetDeviceCodeResponseSchema,
  GetEmployeeWageResponseSchema,
  GetInvoiceResponseSchema,
  GetPaymentRefundResponseSchema,
  GetPaymentResponseSchema,
  GetShiftResponseSchema,
  GetTeamMemberWageResponseSchema,
  GetTerminalCheckoutResponseSchema,
  GetTerminalRefundResponseSchema,
  InvoiceSchema,
  LinkCustomerToGiftCardResponseSchema,
  ListBankAccountsResponseSchema,
  ListBreakTypesResponseSchema,
  ListCardsResponseSchema,
  ListCashDrawerShiftEventsResponseSchema,
  ListCashDrawerShiftsResponseSchema,
  ListCatalogResponseSchema,
  ListCustomerGroupsResponseSchema,
  ListCustomerSegmentsResponseSchema,
  ListCustomersResponseSchema,
  ListDeviceCodesResponseSchema,
  ListDisputeEvidenceResponseSchema,
  ListDisputesResponseSchema,
  ListEmployeeWagesResponseSchema,
  ListEmployeesResponseSchema,
  ListGiftCardActivitiesResponseSchema,
  ListGiftCardsResponseSchema,
  ListInvoicesResponseSchema,
  ListLocationsResponseSchema,
  ListLoyaltyProgramsResponseSchema,
  ListMerchantsResponseSchema,
  ListPaymentRefundsResponseSchema,
  ListPaymentsResponseSchema,
  ListRefundsResponseSchema,
  ListSitesResponseSchema,
  ListSubscriptionEventsResponseSchema,
  ListTeamMemberBookingProfilesResponseSchema,
  ListTeamMemberWagesResponseSchema,
  ListTransactionsResponseSchema,
  ListWorkweekConfigsResponseSchema,
  LocationSchema,
  LoyaltyEventAccumulatePointsSchema,
  LoyaltyEventAdjustPointsSchema,
  MoneySchema,
  OrderSchema,
  PayOrderResponseSchema,
  PaymentSchema,
  PublishInvoiceResponseSchema,
  RedeemLoyaltyRewardResponseSchema,
  RefundPaymentRequestSchema,
  RefundPaymentResponseSchema,
  RegisterDomainRequestSchema,
  RegisterDomainResponseSchema,
  RemoveGroupFromCustomerResponseSchema,
  ResumeSubscriptionResponseSchema,
  RetrieveBookingResponseSchema,
  RetrieveBusinessBookingProfileResponseSchema,
  RetrieveCardResponseSchema,
  RetrieveCashDrawerShiftResponseSchema,
  RetrieveCatalogObjectResponseSchema,
  RetrieveCustomerGroupResponseSchema,
  RetrieveCustomerResponseSchema,
  RetrieveCustomerSegmentResponseSchema,
  RetrieveDisputeEvidenceResponseSchema,
  RetrieveDisputeResponseSchema,
  RetrieveEmployeeResponseSchema,
  RetrieveGiftCardFromGANRequestSchema,
  RetrieveGiftCardFromGANResponseSchema,
  RetrieveGiftCardFromNonceRequestSchema,
  RetrieveGiftCardFromNonceResponseSchema,
  RetrieveGiftCardResponseSchema,
  RetrieveInventoryAdjustmentResponseSchema,
  RetrieveInventoryChangesResponseSchema,
  RetrieveInventoryCountResponseSchema,
  RetrieveInventoryPhysicalCountResponseSchema,
  RetrieveInventoryTransferResponseSchema,
  RetrieveLocationResponseSchema,
  RetrieveLoyaltyAccountResponseSchema,
  RetrieveLoyaltyProgramResponseSchema,
  RetrieveLoyaltyRewardResponseSchema,
  RetrieveMerchantResponseSchema,
  RetrieveOrderResponseSchema,
  RetrieveSnippetResponseSchema,
  RetrieveSubscriptionResponseSchema,
  RetrieveTeamMemberBookingProfileResponseSchema,
  RetrieveTeamMemberResponseSchema,
  RetrieveTransactionResponseSchema,
  RetrieveWageSettingResponseSchema,
  SearchAvailabilityRequestSchema,
  SearchAvailabilityResponseSchema,
  SearchCatalogItemsRequestSchema,
  SearchCatalogItemsResponseSchema,
  SearchCatalogObjectsRequestSchema,
  SearchCatalogObjectsResponseSchema,
  SearchCustomersRequestSchema,
  SearchCustomersResponseSchema,
  SearchInvoicesRequestSchema,
  SearchInvoicesResponseSchema,
  SearchLoyaltyAccountsRequestSchema,
  SearchLoyaltyAccountsResponseSchema,
  SearchLoyaltyEventsRequestSchema,
  SearchLoyaltyEventsResponseSchema,
  SearchLoyaltyRewardsRequestSchema,
  SearchLoyaltyRewardsResponseSchema,
  SearchOrdersRequestSchema,
  SearchOrdersResponseSchema,
  SearchShiftsRequestSchema,
  SearchShiftsResponseSchema,
  SearchSubscriptionsRequestSchema,
  SearchSubscriptionsResponseSchema,
  SearchTeamMembersRequestSchema,
  SearchTeamMembersResponseSchema,
  SearchTerminalCheckoutsRequestSchema,
  SearchTerminalCheckoutsResponseSchema,
  SearchTerminalRefundsRequestSchema,
  SearchTerminalRefundsResponseSchema,
  ShiftSchema,
  SnippetSchema,
  SubmitEvidenceResponseSchema,
  SubscriptionSchema,
  TeamMemberSchema,
  UnlinkCustomerFromGiftCardResponseSchema,
  UpdateBookingResponseSchema,
  UpdateBreakTypeResponseSchema,
  UpdateCustomerGroupResponseSchema,
  UpdateCustomerResponseSchema,
  UpdateInvoiceResponseSchema,
  UpdateItemModifierListsRequestSchema,
  UpdateItemModifierListsResponseSchema,
  UpdateItemTaxesRequestSchema,
  UpdateItemTaxesResponseSchema,
  UpdateLocationResponseSchema,
  UpdateOrderResponseSchema,
  UpdatePaymentResponseSchema,
  UpdateShiftResponseSchema,
  UpdateSubscriptionResponseSchema,
  UpdateTeamMemberResponseSchema,
  UpdateWageSettingResponseSchema,
  UpdateWorkweekConfigResponseSchema,
  UpsertCatalogObjectRequestSchema,
  UpsertCatalogObjectResponseSchema,
  UpsertSnippetResponseSchema,
  VoidTransactionResponseSchema,
  WageSettingSchema,
  WorkweekConfigSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ApplePayDomains: t.procedure
    .input(RegisterDomainRequestSchema)
    .output(RegisterDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BankAccounts: t.procedure
    .input(type({ 'cursor?': 'string', 'limit?': 'number.integer', 'location_id?': 'string' }))
    .output(ListBankAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BankAccountsByV1IdV1BankAccountId: t.procedure
    .input(type({ v1_bank_account_id: 'string' }))
    .output(GetBankAccountByV1IdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BankAccountsBankAccountId: t.procedure
    .input(type({ bank_account_id: 'string' }))
    .output(GetBankAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Bookings: t.procedure
    .input(CreateBookingRequestSchema)
    .output(CreateBookingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsAvailabilitySearch: t.procedure
    .input(SearchAvailabilityRequestSchema)
    .output(SearchAvailabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBusinessBookingProfile: t.procedure
    .output(RetrieveBusinessBookingProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsTeamMemberBookingProfiles: t.procedure
    .input(
      type({
        'bookable_only?': 'boolean',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'location_id?': 'string',
      }),
    )
    .output(ListTeamMemberBookingProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsTeamMemberBookingProfilesTeamMemberId: t.procedure
    .input(type({ team_member_id: 'string' }))
    .output(RetrieveTeamMemberBookingProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingId: t.procedure
    .input(type({ booking_id: 'string' }))
    .output(RetrieveBookingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2BookingsBookingId: t.procedure
    .input(
      type({
        booking_id: 'string',
        booking: BookingSchema,
        'idempotency_key?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A unique key to make this request an idempotent operation.'),
      }),
    )
    .output(UpdateBookingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingIdCancel: t.procedure
    .input(
      type({
        booking_id: 'string',
        'booking_version?': type('number.integer >= 0').describe(
          'The revision number for the booking used for optimistic concurrency.',
        ),
        'idempotency_key?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A unique key to make this request an idempotent operation.'),
      }),
    )
    .output(CancelBookingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Cards: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'customer_id?': 'string',
        'include_disabled?': 'boolean',
        'reference_id?': 'string',
        'sort_order?': 'string',
      }),
    )
    .output(ListCardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Cards: t.procedure
    .input(CreateCardRequestSchema)
    .output(CreateCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CardsCardId: t.procedure
    .input(type({ card_id: 'string' }))
    .output(RetrieveCardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CardsCardIdDisable: t.procedure
    .input(type({ card_id: 'string' }))
    .output(DisableCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CashDrawersShifts: t.procedure
    .input(
      type({
        location_id: 'string',
        'sort_order?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(ListCashDrawerShiftsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CashDrawersShiftsShiftId: t.procedure
    .input(type({ location_id: 'string', shift_id: 'string' }))
    .output(RetrieveCashDrawerShiftResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CashDrawersShiftsShiftIdEvents: t.procedure
    .input(
      type({
        location_id: 'string',
        shift_id: 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(ListCashDrawerShiftEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogBatchDelete: t.procedure
    .input(BatchDeleteCatalogObjectsRequestSchema)
    .output(BatchDeleteCatalogObjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogBatchRetrieve: t.procedure
    .input(BatchRetrieveCatalogObjectsRequestSchema)
    .output(BatchRetrieveCatalogObjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogBatchUpsert: t.procedure
    .input(BatchUpsertCatalogObjectsRequestSchema)
    .output(BatchUpsertCatalogObjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogInfo: t.procedure.output(CatalogInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CatalogList: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'types?': 'string',
        'catalog_version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ListCatalogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogObject: t.procedure
    .input(UpsertCatalogObjectRequestSchema)
    .output(UpsertCatalogObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogObjectObjectId: t.procedure
    .input(
      type({
        object_id: 'string',
        'include_related_objects?': 'boolean',
        'catalog_version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RetrieveCatalogObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogObjectObjectId: t.procedure
    .input(type({ object_id: 'string' }))
    .output(DeleteCatalogObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogSearch: t.procedure
    .input(SearchCatalogObjectsRequestSchema)
    .output(SearchCatalogObjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogSearchCatalogItems: t.procedure
    .input(SearchCatalogItemsRequestSchema)
    .output(SearchCatalogItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogUpdateItemModifierLists: t.procedure
    .input(UpdateItemModifierListsRequestSchema)
    .output(UpdateItemModifierListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogUpdateItemTaxes: t.procedure
    .input(UpdateItemTaxesRequestSchema)
    .output(UpdateItemTaxesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number.integer',
        'sort_field?': 'string',
        'sort_order?': 'string',
      }),
    )
    .output(ListCustomersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Customers: t.procedure
    .input(CreateCustomerRequestSchema)
    .output(CreateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersGroups: t.procedure
    .input(type({ 'cursor?': 'string', 'limit?': 'number.integer' }))
    .output(ListCustomerGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersGroups: t.procedure
    .input(CreateCustomerGroupRequestSchema)
    .output(CreateCustomerGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersGroupsGroupId: t.procedure
    .input(type({ group_id: 'string' }))
    .output(RetrieveCustomerGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersGroupsGroupId: t.procedure
    .input(type({ group_id: 'string', group: CustomerGroupSchema }))
    .output(UpdateCustomerGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersGroupsGroupId: t.procedure
    .input(type({ group_id: 'string' }))
    .output(DeleteCustomerGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersSearch: t.procedure
    .input(SearchCustomersRequestSchema)
    .output(SearchCustomersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersSegments: t.procedure
    .input(type({ 'cursor?': 'string', 'limit?': 'number.integer' }))
    .output(ListCustomerSegmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersSegmentsSegmentId: t.procedure
    .input(type({ segment_id: 'string' }))
    .output(RetrieveCustomerSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(type({ customer_id: 'string' }))
    .output(RetrieveCustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: 'string',
        'address?': AddressSchema,
        'birthday?': type('string').describe(
          'The birthday associated with the customer profile, in RFC 3339 format. The year is optional. The timezone and time are not allowed.\nFor example, `0000-09-21T00:00:00-00:00` represents a birthday on September 21 and `1998-09-21T00:00:00-00:00` represents a birthday on September 21, 1998.\nYou can also specify this value in `YYYY-MM-DD` format.',
        ),
        'company_name?': type('string').describe(
          'A business name associated with the customer profile.',
        ),
        'email_address?': type('string').describe(
          'The email address associated with the customer profile.',
        ),
        'family_name?': type('string').describe(
          'The family name (that is, the last name) associated with the customer profile.',
        ),
        'given_name?': type('string').describe(
          'The given name (that is, the first name) associated with the customer profile.',
        ),
        'nickname?': type('string').describe('A nickname for the customer profile.'),
        'note?': type('string').describe('A custom note associated with the customer profile.'),
        'phone_number?': type('string').describe(
          'The 11-digit phone number associated with the customer profile.',
        ),
        'reference_id?': type('string').describe(
          'An optional second ID used to associate the customer profile with an\nentity in another system.',
        ),
        'version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The current version of the customer profile.\n\nAs a best practice, you should include this field to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. For more information, see [Update a customer profile](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#update-a-customer-profile).',
          ),
      }),
    )
    .output(UpdateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: 'string',
        'version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DeleteCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdCards: t.procedure
    .input(
      type({
        customer_id: 'string',
        'billing_address?': AddressSchema,
        card_nonce: type('string').describe(
          'A card nonce representing the credit card to link to the customer.\n\nCard nonces are generated by the Square payment form when customers enter\ntheir card information. For more information, see\n[Walkthrough: Integrate Square Payments in a Website](https://developer.squareup.com/docs/web-payments/take-card-payment).\n\n__NOTE:__ Card nonces generated by digital wallets (such as Apple Pay)\ncannot be used to create a customer card.',
        ),
        'cardholder_name?': type('string').describe('The full name printed on the credit card.'),
        'verification_token?': type('string').describe(
          'An identifying token generated by [Payments.verifyBuyer()](https://developer.squareup.com/reference/sdks/web/payments/objects/Payments#Payments.verifyBuyer).\nVerification tokens encapsulate customer device information and 3-D Secure\nchallenge results to indicate that Square has verified the buyer identity.',
        ),
      }),
    )
    .output(CreateCustomerCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdCardsCardId: t.procedure
    .input(type({ customer_id: 'string', card_id: 'string' }))
    .output(DeleteCustomerCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerIdGroupsGroupId: t.procedure
    .input(type({ customer_id: 'string', group_id: 'string' }))
    .output(AddGroupToCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdGroupsGroupId: t.procedure
    .input(type({ customer_id: 'string', group_id: 'string' }))
    .output(RemoveGroupFromCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DevicesCodes: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'location_id?': 'string',
        'product_type?': 'string',
        'status?': 'string',
      }),
    )
    .output(ListDeviceCodesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DevicesCodes: t.procedure
    .input(CreateDeviceCodeRequestSchema)
    .output(CreateDeviceCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DevicesCodesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetDeviceCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disputes: t.procedure
    .input(type({ 'cursor?': 'string', 'states?': 'string', 'location_id?': 'string' }))
    .output(ListDisputesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeId: t.procedure
    .input(type({ dispute_id: 'string' }))
    .output(RetrieveDisputeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdAccept: t.procedure
    .input(type({ dispute_id: 'string' }))
    .output(AcceptDisputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdEvidence: t.procedure
    .input(type({ dispute_id: 'string', 'cursor?': 'string' }))
    .output(ListDisputeEvidenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdEvidenceText: t.procedure
    .input(
      type({
        dispute_id: 'string',
        evidence_text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The evidence string.'),
        'evidence_type?': type('string').describe('The type of evidence you are uploading.'),
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
          .describe(
            'The Unique ID. For more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          ),
      }),
    )
    .output(CreateDisputeEvidenceTextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdEvidenceEvidenceId: t.procedure
    .input(type({ dispute_id: 'string', evidence_id: 'string' }))
    .output(RetrieveDisputeEvidenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DisputesDisputeIdEvidenceEvidenceId: t.procedure
    .input(type({ dispute_id: 'string', evidence_id: 'string' }))
    .output(DeleteDisputeEvidenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdSubmitEvidence: t.procedure
    .input(type({ dispute_id: 'string' }))
    .output(SubmitEvidenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Employees: t.procedure
    .input(
      type({
        'location_id?': 'string',
        'status?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(ListEmployeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmployeesId: t.procedure
    .input(type({ id: 'string' }))
    .output(RetrieveEmployeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GiftCards: t.procedure
    .input(
      type({
        'type?': 'string',
        'state?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'customer_id?': 'string',
      }),
    )
    .output(ListGiftCardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCards: t.procedure
    .input(CreateGiftCardRequestSchema)
    .output(CreateGiftCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GiftCardsActivities: t.procedure
    .input(
      type({
        'gift_card_id?': 'string',
        'type?': 'string',
        'location_id?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'sort_order?': 'string',
      }),
    )
    .output(ListGiftCardActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsActivities: t.procedure
    .input(CreateGiftCardActivityRequestSchema)
    .output(CreateGiftCardActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsFromGan: t.procedure
    .input(RetrieveGiftCardFromGANRequestSchema)
    .output(RetrieveGiftCardFromGANResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsFromNonce: t.procedure
    .input(RetrieveGiftCardFromNonceRequestSchema)
    .output(RetrieveGiftCardFromNonceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsGiftCardIdLinkCustomer: t.procedure
    .input(
      type({
        gift_card_id: 'string',
        customer_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
          .describe('The ID of the customer to be linked.'),
      }),
    )
    .output(LinkCustomerToGiftCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsGiftCardIdUnlinkCustomer: t.procedure
    .input(
      type({
        gift_card_id: 'string',
        customer_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
          .describe(''),
      }),
    )
    .output(UnlinkCustomerFromGiftCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GiftCardsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RetrieveGiftCardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryAdjustmentAdjustmentId: t.procedure
    .input(type({ adjustment_id: 'string' }))
    .output(RetrieveInventoryAdjustmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryAdjustmentsAdjustmentId: t.procedure
    .input(type({ adjustment_id: 'string' }))
    .output(RetrieveInventoryAdjustmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryBatchChange: t.procedure
    .input(BatchChangeInventoryRequestSchema)
    .output(BatchChangeInventoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryBatchRetrieveChanges: t.procedure
    .input(BatchRetrieveInventoryChangesRequestSchema)
    .output(BatchRetrieveInventoryChangesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryBatchRetrieveCounts: t.procedure
    .input(BatchRetrieveInventoryCountsRequestSchema)
    .output(BatchRetrieveInventoryCountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryChangesBatchCreate: t.procedure
    .input(BatchChangeInventoryRequestSchema)
    .output(BatchChangeInventoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryChangesBatchRetrieve: t.procedure
    .input(BatchRetrieveInventoryChangesRequestSchema)
    .output(BatchRetrieveInventoryChangesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryCountsBatchRetrieve: t.procedure
    .input(BatchRetrieveInventoryCountsRequestSchema)
    .output(BatchRetrieveInventoryCountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryPhysicalCountPhysicalCountId: t.procedure
    .input(type({ physical_count_id: 'string' }))
    .output(RetrieveInventoryPhysicalCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryPhysicalCountsPhysicalCountId: t.procedure
    .input(type({ physical_count_id: 'string' }))
    .output(RetrieveInventoryPhysicalCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryTransfersTransferId: t.procedure
    .input(type({ transfer_id: 'string' }))
    .output(RetrieveInventoryTransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryCatalogObjectId: t.procedure
    .input(type({ catalog_object_id: 'string', 'location_ids?': 'string', 'cursor?': 'string' }))
    .output(RetrieveInventoryCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryCatalogObjectIdChanges: t.procedure
    .input(type({ catalog_object_id: 'string', 'location_ids?': 'string', 'cursor?': 'string' }))
    .output(RetrieveInventoryChangesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Invoices: t.procedure
    .input(type({ location_id: 'string', 'cursor?': 'string', 'limit?': 'number.integer' }))
    .output(ListInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Invoices: t.procedure
    .input(CreateInvoiceRequestSchema)
    .output(CreateInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicesSearch: t.procedure
    .input(SearchInvoicesRequestSchema)
    .output(SearchInvoicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicesInvoiceId: t.procedure
    .input(type({ invoice_id: 'string' }))
    .output(GetInvoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicesInvoiceId: t.procedure
    .input(
      type({
        invoice_id: 'string',
        'fields_to_clear?': type('string[]').describe(
          'The list of fields to clear.\nFor examples, see [Update an invoice](https://developer.squareup.com/docs/invoices-api/overview#update-an-invoice).',
        ),
        'idempotency_key?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique string that identifies the `UpdateInvoice` request. If you do not\nprovide `idempotency_key` (or provide an empty string as the value), the endpoint\ntreats each request as independent.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          ),
        invoice: InvoiceSchema,
      }),
    )
    .output(UpdateInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicesInvoiceId: t.procedure
    .input(type({ invoice_id: 'string', 'version?': 'number.integer' }))
    .output(DeleteInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicesInvoiceIdCancel: t.procedure
    .input(
      type({
        invoice_id: 'string',
        version: type('number.integer').describe(
          'The version of the [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) to cancel.\nIf you do not know the version, you can call \n[GetInvoice](https://developer.squareup.com/reference/square_2021-08-18/invoices-api/get-invoice) or [ListInvoices](https://developer.squareup.com/reference/square_2021-08-18/invoices-api/list-invoices).',
        ),
      }),
    )
    .output(CancelInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicesInvoiceIdPublish: t.procedure
    .input(
      type({
        invoice_id: 'string',
        'idempotency_key?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique string that identifies the `PublishInvoice` request. If you do not \nprovide `idempotency_key` (or provide an empty string as the value), the endpoint \ntreats each request as independent.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          ),
        version: type('number.integer').describe(
          'The version of the [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) to publish.\nThis must match the current version of the invoice; otherwise, the request is rejected.',
        ),
      }),
    )
    .output(PublishInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborBreakTypes: t.procedure
    .input(type({ 'location_id?': 'string', 'limit?': 'number.integer', 'cursor?': 'string' }))
    .output(ListBreakTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LaborBreakTypes: t.procedure
    .input(CreateBreakTypeRequestSchema)
    .output(CreateBreakTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborBreakTypesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetBreakTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LaborBreakTypesId: t.procedure
    .input(type({ id: 'string', break_type: BreakTypeSchema }))
    .output(UpdateBreakTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LaborBreakTypesId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteBreakTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborEmployeeWages: t.procedure
    .input(type({ 'employee_id?': 'string', 'limit?': 'number.integer', 'cursor?': 'string' }))
    .output(ListEmployeeWagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborEmployeeWagesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetEmployeeWageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LaborShifts: t.procedure
    .input(CreateShiftRequestSchema)
    .output(CreateShiftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LaborShiftsSearch: t.procedure
    .input(SearchShiftsRequestSchema)
    .output(SearchShiftsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborShiftsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetShiftResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LaborShiftsId: t.procedure
    .input(type({ id: 'string', shift: ShiftSchema }))
    .output(UpdateShiftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LaborShiftsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteShiftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborTeamMemberWages: t.procedure
    .input(type({ 'team_member_id?': 'string', 'limit?': 'number.integer', 'cursor?': 'string' }))
    .output(ListTeamMemberWagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborTeamMemberWagesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetTeamMemberWageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborWorkweekConfigs: t.procedure
    .input(type({ 'limit?': 'number.integer', 'cursor?': 'string' }))
    .output(ListWorkweekConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LaborWorkweekConfigsId: t.procedure
    .input(type({ id: 'string', workweek_config: WorkweekConfigSchema }))
    .output(UpdateWorkweekConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Locations: t.procedure.output(ListLocationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Locations: t.procedure
    .input(CreateLocationRequestSchema)
    .output(CreateLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationId: t.procedure
    .input(type({ location_id: 'string' }))
    .output(RetrieveLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LocationsLocationId: t.procedure
    .input(type({ location_id: 'string', 'location?': LocationSchema }))
    .output(UpdateLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdCheckouts: t.procedure
    .input(
      type({
        location_id: 'string',
        'additional_recipients?': type(ChargeRequestAdditionalRecipientSchema)
          .array()
          .describe(
            'The basic primitive of a multi-party transaction. The value is optional.\nThe transaction facilitated by you can be split from here.\n\nIf you provide this value, the `amount_money` value in your `additional_recipients` field\ncannot be more than 90% of the `total_money` calculated by Square for your order.\nThe `location_id` must be a valid seller location where the checkout is occurring.\n\nThis field requires `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission.\n\nThis field is currently not supported in the Square Sandbox.',
          ),
        'ask_for_shipping_address?': type('boolean').describe(
          'If `true`, Square Checkout collects shipping information on your behalf and stores \nthat information with the transaction information in the Square Seller Dashboard.\n\nDefault: `false`.',
        ),
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            'A unique string that identifies this checkout among others you have created. It can be\nany valid string but must be unique for every order sent to Square Checkout for a given location ID.\n\nThe idempotency key is used to avoid processing the same order more than once. If you are \nunsure whether a particular checkout was created successfully, you can attempt it again with\nthe same idempotency key and all the same other parameters without worrying about creating duplicates.\n\nYou should use a random number/string generator native to the language\nyou are working in to generate strings for your idempotency keys.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          ),
        'merchant_support_email?': type('string')
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe(
            "The email address to display on the Square Checkout confirmation page\nand confirmation email that the buyer can use to contact the seller.\n\nIf this value is not set, the confirmation page and email display the\nprimary email address associated with the seller's Square account.\n\nDefault: none; only exists if explicitly set.",
          ),
        'note?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe(
            'An optional note to associate with the `checkout` object.\n\nThis value cannot exceed 60 characters.',
          ),
        order: CreateOrderRequestSchema,
        'pre_populate_buyer_email?': type('string')
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
          .describe(
            "If provided, the buyer's email is prepopulated on the checkout page\nas an editable text field.\n\nDefault: none; only exists if explicitly set.",
          ),
        'pre_populate_shipping_address?': AddressSchema,
        'redirect_url?': type('string')
          .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))
          .describe(
            'The URL to redirect to after the checkout is completed with `checkoutId`,\n`transactionId`, and `referenceId` appended as URL parameters. For example,\nif the provided redirect URL is `http://www.example.com/order-complete`, a\nsuccessful transaction redirects the customer to:\n\n<pre><code>http://www.example.com/order-complete?checkoutId=xxxxxx&amp;referenceId=xxxxxx&amp;transactionId=xxxxxx</code></pre>\n\nIf you do not provide a redirect URL, Square Checkout displays an order\nconfirmation page on your behalf; however, it is strongly recommended that\nyou provide a redirect URL so you can verify the transaction results and\nfinalize the order through your existing/normal confirmation workflow.\n\nDefault: none; only exists if explicitly set.',
          ),
      }),
    )
    .output(CreateCheckoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationIdRefunds: t.procedure
    .input(
      type({
        location_id: 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'sort_order?': 'string',
        'cursor?': 'string',
      }),
    )
    .output(ListRefundsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationIdTransactions: t.procedure
    .input(
      type({
        location_id: 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'sort_order?': 'string',
        'cursor?': 'string',
      }),
    )
    .output(ListTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdTransactions: t.procedure
    .input(
      type({
        location_id: 'string',
        'additional_recipients?': type(AdditionalRecipientSchema)
          .array()
          .describe(
            'The basic primitive of multi-party transaction. The value is optional.\nThe transaction facilitated by you can be split from here.\n\nIf you provide this value, the `amount_money` value in your additional_recipients\nmust not be more than 90% of the `amount_money` value in the charge request.\nThe `location_id` must be the valid location of the app owner merchant.\n\nThis field requires the `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission.\n\nThis field is currently not supported in sandbox.',
          ),
        amount_money: MoneySchema,
        'billing_address?': AddressSchema,
        'buyer_email_address?': type('string').describe(
          "The buyer's email address, if available. This value is optional,\nbut this transaction is ineligible for chargeback protection if it is not\nprovided.",
        ),
        'card_nonce?': type('string')
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            'A payment token generated from the [Card.tokenize()](https://developer.squareup.com/reference/sdks/web/payments/objects/Card#Card.tokenize) that represents the card\nto charge.\n\nThe application that provides a payment token to this endpoint must be the\n_same application_ that generated the payment token with the Web Payments SDK.\nOtherwise, the nonce is invalid.\n\nDo not provide a value for this field if you provide a value for\n`customer_card_id`.',
          ),
        'customer_card_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            'The ID of the customer card on file to charge. Do\nnot provide a value for this field if you provide a value for `card_nonce`.\n\nIf you provide this value, you _must_ also provide a value for\n`customer_id`.',
          ),
        'customer_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The ID of the customer to associate this transaction with. This field\nis required if you provide a value for `customer_card_id`, and optional\notherwise.',
          ),
        'delay_capture?': type('boolean').describe(
          'If `true`, the request will only perform an Auth on the provided\ncard. You can then later perform either a Capture (with the\n[CaptureTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/capture-transaction) endpoint) or a Void\n(with the [VoidTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/void-transaction) endpoint).\n\nDefault value: `false`',
        ),
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            "A value you specify that uniquely identifies this\ntransaction among transactions you've created.\n\nIf you're unsure whether a particular transaction succeeded,\nyou can reattempt it with the same idempotency key without\nworrying about double-charging the buyer.\n\nSee [Idempotency keys](https://developer.squareup.com/docs/working-with-apis/idempotency) for more information.",
          ),
        'note?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe(
            'An optional note to associate with the transaction.\n\nThis value cannot exceed 60 characters.',
          ),
        'order_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            "The ID of the order to associate with this transaction.\n\nIf you provide this value, the `amount_money` value of your request must\n__exactly match__ the value of the order's `total_money` field.",
          ),
        'reference_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'An optional ID you can associate with the transaction for your own\npurposes (such as to associate the transaction with an entity ID in your\nown database).\n\nThis value cannot exceed 40 characters.',
          ),
        'shipping_address?': AddressSchema,
        'verification_token?': type('string').describe(
          "A token generated by SqPaymentForm's verifyBuyer() that represents\ncustomer's device info and 3ds challenge result.",
        ),
      }),
    )
    .output(ChargeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationIdTransactionsTransactionId: t.procedure
    .input(type({ location_id: 'string', transaction_id: 'string' }))
    .output(RetrieveTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdTransactionsTransactionIdCapture: t.procedure
    .input(type({ location_id: 'string', transaction_id: 'string' }))
    .output(CaptureTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdTransactionsTransactionIdRefund: t.procedure
    .input(
      type({
        location_id: 'string',
        transaction_id: 'string',
        amount_money: MoneySchema,
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            "A value you specify that uniquely identifies this\nrefund among refunds you've created for the tender.\n\nIf you're unsure whether a particular refund succeeded,\nyou can reattempt it with the same idempotency key without\nworrying about duplicating the refund.\n\nSee [Idempotency keys](https://developer.squareup.com/docs/working-with-apis/idempotency) for more information.",
          ),
        'reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            'A description of the reason for the refund.\n\nDefault value: `Refund via API`',
          ),
        tender_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            'The ID of the tender to refund.\n\nA [`Transaction`](https://developer.squareup.com/reference/square_2021-08-18/objects/Transaction) has one or more `tenders` (i.e., methods\nof payment) associated with it, and you refund each tender separately with\nthe Connect API.',
          ),
      }),
    )
    .output(CreateRefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdTransactionsTransactionIdVoid: t.procedure
    .input(type({ location_id: 'string', transaction_id: 'string' }))
    .output(VoidTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyAccounts: t.procedure
    .input(CreateLoyaltyAccountRequestSchema)
    .output(CreateLoyaltyAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyAccountsSearch: t.procedure
    .input(SearchLoyaltyAccountsRequestSchema)
    .output(SearchLoyaltyAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LoyaltyAccountsAccountId: t.procedure
    .input(type({ account_id: 'string' }))
    .output(RetrieveLoyaltyAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyAccountsAccountIdAccumulate: t.procedure
    .input(
      type({
        account_id: 'string',
        accumulate_points: LoyaltyEventAccumulatePointsSchema,
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique string that identifies the `AccumulateLoyaltyPoints` request. \nKeys can be any valid string but must be unique for every request.',
          ),
        location_id: type('string').describe(
          'The [location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) where the purchase was made.',
        ),
      }),
    )
    .output(AccumulateLoyaltyPointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyAccountsAccountIdAdjust: t.procedure
    .input(
      type({
        account_id: 'string',
        adjust_points: LoyaltyEventAdjustPointsSchema,
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique string that identifies this `AdjustLoyaltyPoints` request. \nKeys can be any valid string, but must be unique for every request.',
          ),
      }),
    )
    .output(AdjustLoyaltyPointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyEventsSearch: t.procedure
    .input(SearchLoyaltyEventsRequestSchema)
    .output(SearchLoyaltyEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LoyaltyPrograms: t.procedure.output(ListLoyaltyProgramsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LoyaltyProgramsProgramId: t.procedure
    .input(type({ program_id: 'string' }))
    .output(RetrieveLoyaltyProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyProgramsProgramIdCalculate: t.procedure
    .input(
      type({
        program_id: 'string',
        'order_id?': type('string').describe(
          'The [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) ID for which to calculate the points.\nSpecify this field if your application uses the Orders API to process orders.\nOtherwise, specify the `transaction_amount_money`.',
        ),
        'transaction_amount_money?': MoneySchema,
      }),
    )
    .output(CalculateLoyaltyPointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyRewards: t.procedure
    .input(CreateLoyaltyRewardRequestSchema)
    .output(CreateLoyaltyRewardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyRewardsSearch: t.procedure
    .input(SearchLoyaltyRewardsRequestSchema)
    .output(SearchLoyaltyRewardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LoyaltyRewardsRewardId: t.procedure
    .input(type({ reward_id: 'string' }))
    .output(RetrieveLoyaltyRewardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LoyaltyRewardsRewardId: t.procedure
    .input(type({ reward_id: 'string' }))
    .output(DeleteLoyaltyRewardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyRewardsRewardIdRedeem: t.procedure
    .input(
      type({
        reward_id: 'string',
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique string that identifies this `RedeemLoyaltyReward` request. \nKeys can be any valid string, but must be unique for every request.',
          ),
        location_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The ID of the [location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) where the reward is redeemed.',
          ),
      }),
    )
    .output(RedeemLoyaltyRewardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Merchants: t.procedure
    .input(type({ 'cursor?': 'number.integer' }))
    .output(ListMerchantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MerchantsMerchantId: t.procedure
    .input(type({ merchant_id: 'string' }))
    .output(RetrieveMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Orders: t.procedure
    .input(CreateOrderRequestSchema)
    .output(CreateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OrdersBatchRetrieve: t.procedure
    .input(BatchRetrieveOrdersRequestSchema)
    .output(BatchRetrieveOrdersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OrdersCalculate: t.procedure
    .input(CalculateOrderRequestSchema)
    .output(CalculateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OrdersSearch: t.procedure
    .input(SearchOrdersRequestSchema)
    .output(SearchOrdersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrdersOrderId: t.procedure
    .input(type({ order_id: 'string' }))
    .output(RetrieveOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2OrdersOrderId: t.procedure
    .input(
      type({
        order_id: 'string',
        'fields_to_clear?': type('string[]').describe(
          'The [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders#on-dot-notation)\nfields to clear. For example, `line_items[uid].note`.\nFor more information, see [Deleting fields](https://developer.squareup.com/docs/orders-api/manage-orders#delete-fields).',
        ),
        'idempotency_key?': type('string')
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            'A value you specify that uniquely identifies this update request.\n\nIf you are unsure whether a particular update was applied to an order successfully,\nyou can reattempt it with the same idempotency key without\nworrying about creating duplicate updates to the order.\nThe latest order version is returned.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/basics/api101/idempotency).',
          ),
        'order?': OrderSchema,
      }),
    )
    .output(UpdateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OrdersOrderIdPay: t.procedure
    .input(
      type({
        order_id: 'string',
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            'A value you specify that uniquely identifies this request among requests you have sent. If\nyou are unsure whether a particular payment request was completed successfully, you can reattempt\nit with the same idempotency key without worrying about duplicate payments.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          ),
        'order_version?': type('number.integer').describe(
          'The version of the order being paid. If not supplied, the latest version will be paid.',
        ),
        'payment_ids?': type('string[]').describe(
          'The IDs of the [payments](https://developer.squareup.com/reference/square_2021-08-18/objects/Payment) to collect.\nThe payment total must match the order total.',
        ),
      }),
    )
    .output(PayOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payments: t.procedure
    .input(
      type({
        'begin_time?': 'string',
        'end_time?': 'string',
        'sort_order?': 'string',
        'cursor?': 'string',
        'location_id?': 'string',
        'total?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'last_4?': 'string',
        'card_brand?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(ListPaymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payments: t.procedure
    .input(CreatePaymentRequestSchema)
    .output(CreatePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsCancel: t.procedure
    .input(CancelPaymentByIdempotencyKeyRequestSchema)
    .output(CancelPaymentByIdempotencyKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentId: t.procedure
    .input(type({ payment_id: 'string' }))
    .output(GetPaymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2PaymentsPaymentId: t.procedure
    .input(
      type({
        payment_id: 'string',
        idempotency_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
          .describe(
            'A unique string that identifies this `UpdatePayment` request. Keys can be any valid string\nbut must be unique for every `UpdatePayment` request.\n\nThe maximum is 45 characters.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/basics/api101/idempotency).',
          ),
        'payment?': PaymentSchema,
      }),
    )
    .output(UpdatePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdCancel: t.procedure
    .input(type({ payment_id: 'string' }))
    .output(CancelPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdComplete: t.procedure
    .input(type({ payment_id: 'string' }))
    .output(CompletePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Refunds: t.procedure
    .input(
      type({
        'begin_time?': 'string',
        'end_time?': 'string',
        'sort_order?': 'string',
        'cursor?': 'string',
        'location_id?': 'string',
        'status?': 'string',
        'source_type?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(ListPaymentRefundsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Refunds: t.procedure
    .input(RefundPaymentRequestSchema)
    .output(RefundPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2RefundsRefundId: t.procedure
    .input(type({ refund_id: 'string' }))
    .output(GetPaymentRefundResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sites: t.procedure.output(ListSitesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2SitesSiteIdSnippet: t.procedure
    .input(type({ site_id: 'string' }))
    .output(RetrieveSnippetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SitesSiteIdSnippet: t.procedure
    .input(type({ site_id: 'string', snippet: SnippetSchema }))
    .output(UpsertSnippetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SitesSiteIdSnippet: t.procedure
    .input(type({ site_id: 'string' }))
    .output(DeleteSnippetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Subscriptions: t.procedure
    .input(CreateSubscriptionRequestSchema)
    .output(CreateSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SubscriptionsSearch: t.procedure
    .input(SearchSubscriptionsRequestSchema)
    .output(SearchSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SubscriptionsSubscriptionId: t.procedure
    .input(type({ subscription_id: 'string' }))
    .output(RetrieveSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2SubscriptionsSubscriptionId: t.procedure
    .input(type({ subscription_id: 'string', 'subscription?': SubscriptionSchema }))
    .output(UpdateSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SubscriptionsSubscriptionIdCancel: t.procedure
    .input(type({ subscription_id: 'string' }))
    .output(CancelSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SubscriptionsSubscriptionIdEvents: t.procedure
    .input(type({ subscription_id: 'string', 'cursor?': 'string', 'limit?': 'number.integer' }))
    .output(ListSubscriptionEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SubscriptionsSubscriptionIdResume: t.procedure
    .input(type({ subscription_id: 'string' }))
    .output(ResumeSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TeamMembers: t.procedure
    .input(CreateTeamMemberRequestSchema)
    .output(CreateTeamMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TeamMembersBulkCreate: t.procedure
    .input(BulkCreateTeamMembersRequestSchema)
    .output(BulkCreateTeamMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TeamMembersBulkUpdate: t.procedure
    .input(BulkUpdateTeamMembersRequestSchema)
    .output(BulkUpdateTeamMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TeamMembersSearch: t.procedure
    .input(SearchTeamMembersRequestSchema)
    .output(SearchTeamMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamMembersTeamMemberId: t.procedure
    .input(type({ team_member_id: 'string' }))
    .output(RetrieveTeamMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2TeamMembersTeamMemberId: t.procedure
    .input(type({ team_member_id: 'string', 'team_member?': TeamMemberSchema }))
    .output(UpdateTeamMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamMembersTeamMemberIdWageSetting: t.procedure
    .input(type({ team_member_id: 'string' }))
    .output(RetrieveWageSettingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2TeamMembersTeamMemberIdWageSetting: t.procedure
    .input(type({ team_member_id: 'string', wage_setting: WageSettingSchema }))
    .output(UpdateWageSettingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsCheckouts: t.procedure
    .input(CreateTerminalCheckoutRequestSchema)
    .output(CreateTerminalCheckoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsCheckoutsSearch: t.procedure
    .input(SearchTerminalCheckoutsRequestSchema)
    .output(SearchTerminalCheckoutsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsCheckoutsCheckoutId: t.procedure
    .input(type({ checkout_id: 'string' }))
    .output(GetTerminalCheckoutResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsCheckoutsCheckoutIdCancel: t.procedure
    .input(type({ checkout_id: 'string' }))
    .output(CancelTerminalCheckoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsRefunds: t.procedure
    .input(CreateTerminalRefundRequestSchema)
    .output(CreateTerminalRefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsRefundsSearch: t.procedure
    .input(SearchTerminalRefundsRequestSchema)
    .output(SearchTerminalRefundsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsRefundsTerminalRefundId: t.procedure
    .input(type({ terminal_refund_id: 'string' }))
    .output(GetTerminalRefundResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsRefundsTerminalRefundIdCancel: t.procedure
    .input(type({ terminal_refund_id: 'string' }))
    .output(CancelTerminalRefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
