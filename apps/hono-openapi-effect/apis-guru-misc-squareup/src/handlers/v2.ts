import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AcceptDisputeResponseSchema,
  AccumulateLoyaltyPointsRequestSchema,
  AccumulateLoyaltyPointsResponseSchema,
  AddGroupToCustomerResponseSchema,
  AdjustLoyaltyPointsRequestSchema,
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
  BulkCreateTeamMembersRequestSchema,
  BulkCreateTeamMembersResponseSchema,
  BulkUpdateTeamMembersRequestSchema,
  BulkUpdateTeamMembersResponseSchema,
  CalculateLoyaltyPointsRequestSchema,
  CalculateLoyaltyPointsResponseSchema,
  CalculateOrderRequestSchema,
  CalculateOrderResponseSchema,
  CancelBookingRequestSchema,
  CancelBookingResponseSchema,
  CancelInvoiceRequestSchema,
  CancelInvoiceResponseSchema,
  CancelPaymentByIdempotencyKeyRequestSchema,
  CancelPaymentByIdempotencyKeyResponseSchema,
  CancelPaymentResponseSchema,
  CancelSubscriptionResponseSchema,
  CancelTerminalCheckoutResponseSchema,
  CancelTerminalRefundResponseSchema,
  CaptureTransactionResponseSchema,
  CatalogInfoResponseSchema,
  ChargeRequestSchema,
  ChargeResponseSchema,
  CompletePaymentResponseSchema,
  CreateBookingRequestSchema,
  CreateBookingResponseSchema,
  CreateBreakTypeRequestSchema,
  CreateBreakTypeResponseSchema,
  CreateCardRequestSchema,
  CreateCardResponseSchema,
  CreateCheckoutRequestSchema,
  CreateCheckoutResponseSchema,
  CreateCustomerCardRequestSchema,
  CreateCustomerCardResponseSchema,
  CreateCustomerGroupRequestSchema,
  CreateCustomerGroupResponseSchema,
  CreateCustomerRequestSchema,
  CreateCustomerResponseSchema,
  CreateDeviceCodeRequestSchema,
  CreateDeviceCodeResponseSchema,
  CreateDisputeEvidenceTextRequestSchema,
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
  CreateRefundRequestSchema,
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
  LinkCustomerToGiftCardRequestSchema,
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
  PayOrderRequestSchema,
  PayOrderResponseSchema,
  PublishInvoiceRequestSchema,
  PublishInvoiceResponseSchema,
  RedeemLoyaltyRewardRequestSchema,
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
  SubmitEvidenceResponseSchema,
  UnlinkCustomerFromGiftCardRequestSchema,
  UnlinkCustomerFromGiftCardResponseSchema,
  UpdateBookingRequestSchema,
  UpdateBookingResponseSchema,
  UpdateBreakTypeRequestSchema,
  UpdateBreakTypeResponseSchema,
  UpdateCustomerGroupRequestSchema,
  UpdateCustomerGroupResponseSchema,
  UpdateCustomerRequestSchema,
  UpdateCustomerResponseSchema,
  UpdateInvoiceRequestSchema,
  UpdateInvoiceResponseSchema,
  UpdateItemModifierListsRequestSchema,
  UpdateItemModifierListsResponseSchema,
  UpdateItemTaxesRequestSchema,
  UpdateItemTaxesResponseSchema,
  UpdateLocationRequestSchema,
  UpdateLocationResponseSchema,
  UpdateOrderRequestSchema,
  UpdateOrderResponseSchema,
  UpdatePaymentRequestSchema,
  UpdatePaymentResponseSchema,
  UpdateShiftRequestSchema,
  UpdateShiftResponseSchema,
  UpdateSubscriptionRequestSchema,
  UpdateSubscriptionResponseSchema,
  UpdateTeamMemberRequestSchema,
  UpdateTeamMemberResponseSchema,
  UpdateWageSettingRequestSchema,
  UpdateWageSettingResponseSchema,
  UpdateWorkweekConfigRequestSchema,
  UpdateWorkweekConfigResponseSchema,
  UpsertCatalogObjectRequestSchema,
  UpsertCatalogObjectResponseSchema,
  UpsertSnippetRequestSchema,
  UpsertSnippetResponseSchema,
  VoidTransactionResponseSchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/apple-pay/domains',
    describeRoute({
      description:
        'Activates a domain for use with Apple Pay on the Web and Square. A validation\nis performed on this domain by Apple to ensure that it is properly set up as\nan Apple Pay enabled domain.\n\nThis endpoint provides an easy way for platform developers to bulk activate\nApple Pay on the Web with Square for merchants using their platform.\n\nTo learn more about Web Apple Pay, see\n[Add the Apple Pay on the Web Button](https://developer.squareup.com/docs/payment-form/add-digital-wallets/apple-pay).',
      operationId: 'RegisterDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegisterDomainResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: [] }],
      summary: 'RegisterDomain',
      tags: ['ApplePay'],
    }),
    validator('json', Schema.toStandardSchemaV1(RegisterDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts',
    describeRoute({
      description:
        'Returns a list of [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount) objects linked to a Square account.',
      operationId: 'ListBankAccounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListBankAccountsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['BANK_ACCOUNTS_READ'] }],
      summary: 'ListBankAccounts',
      tags: ['BankAccounts'],
    }),
    validator(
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
    describeRoute({
      description:
        'Returns details of a [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount) identified by V1 bank account ID.',
      operationId: 'GetBankAccountByV1Id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBankAccountByV1IdResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['BANK_ACCOUNTS_READ'] }],
      summary: 'GetBankAccountByV1Id',
      tags: ['BankAccounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ v1_bank_account_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bank-accounts/:bank_account_id',
    describeRoute({
      description:
        'Returns details of a [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount)\nlinked to a Square account.',
      operationId: 'GetBankAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBankAccountResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['BANK_ACCOUNTS_READ'] }],
      summary: 'GetBankAccount',
      tags: ['BankAccounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bank_account_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings',
    describeRoute({
      description: 'Creates a booking.',
      operationId: 'CreateBooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBookingResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['APPOINTMENTS_WRITE'] }],
      summary: 'CreateBooking',
      tags: ['Bookings'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateBookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/availability/search',
    describeRoute({
      description: 'Searches for availabilities for booking.',
      operationId: 'SearchAvailability',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchAvailabilityResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['APPOINTMENTS_READ'] }],
      summary: 'SearchAvailability',
      tags: ['Bookings'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchAvailabilityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/business-booking-profile',
    describeRoute({
      description: "Retrieves a seller's booking profile.",
      operationId: 'RetrieveBusinessBookingProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RetrieveBusinessBookingProfileResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['APPOINTMENTS_BUSINESS_SETTINGS_READ'] }],
      summary: 'RetrieveBusinessBookingProfile',
      tags: ['Bookings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/team-member-booking-profiles',
    describeRoute({
      description: 'Lists booking profiles for team members.',
      operationId: 'ListTeamMemberBookingProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListTeamMemberBookingProfilesResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['APPOINTMENTS_BUSINESS_SETTINGS_READ'] }],
      summary: 'ListTeamMemberBookingProfiles',
      tags: ['Bookings'],
    }),
    validator(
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
    describeRoute({
      description: "Retrieves a team member's booking profile.",
      operationId: 'RetrieveTeamMemberBookingProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RetrieveTeamMemberBookingProfileResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['APPOINTMENTS_BUSINESS_SETTINGS_READ'] }],
      summary: 'RetrieveTeamMemberBookingProfile',
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bookings/:booking_id',
    describeRoute({
      description: 'Retrieves a booking.',
      operationId: 'RetrieveBooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveBookingResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['APPOINTMENTS_READ'] }],
      summary: 'RetrieveBooking',
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ booking_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/bookings/:booking_id',
    describeRoute({
      description: 'Updates a booking.',
      operationId: 'UpdateBooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateBookingResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['APPOINTMENTS_WRITE'] }],
      summary: 'UpdateBooking',
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ booking_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateBookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bookings/:booking_id/cancel',
    describeRoute({
      description: 'Cancels an existing booking.',
      operationId: 'CancelBooking',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelBookingResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['APPOINTMENTS_WRITE'] }],
      summary: 'CancelBooking',
      tags: ['Bookings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ booking_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CancelBookingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cards',
    describeRoute({
      description:
        'Retrieves a list of cards owned by the account making the request.\nA max of 25 cards will be returned.',
      operationId: 'ListCards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCardsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'ListCards',
      tags: ['Cards'],
    }),
    validator(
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
    describeRoute({
      description: 'Adds a card on file to an existing merchant.',
      operationId: 'CreateCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CreateCard',
      tags: ['Cards'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cards/:card_id',
    describeRoute({
      description: 'Retrieves details for a specific Card.',
      operationId: 'RetrieveCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'RetrieveCard',
      tags: ['Cards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/cards/:card_id/disable',
    describeRoute({
      description:
        'Disables the card, preventing any further updates or charges.\nDisabling an already disabled card is allowed but has no effect.',
      operationId: 'DisableCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisableCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'DisableCard',
      tags: ['Cards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts',
    describeRoute({
      description:
        'Provides the details for all of the cash drawer shifts for a location\nin a date range.',
      operationId: 'ListCashDrawerShifts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCashDrawerShiftsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CASH_DRAWER_READ'] }],
      summary: 'ListCashDrawerShifts',
      tags: ['CashDrawers'],
    }),
    validator(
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
    describeRoute({
      description:
        'Provides the summary details for a single cash drawer shift. See\n[ListCashDrawerShiftEvents](https://developer.squareup.com/reference/square_2021-08-18/cash-drawers-api/list-cash-drawer-shift-events) for a list of cash drawer shift events.',
      operationId: 'RetrieveCashDrawerShift',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveCashDrawerShiftResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CASH_DRAWER_READ'] }],
      summary: 'RetrieveCashDrawerShift',
      tags: ['CashDrawers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shift_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id/events',
    describeRoute({
      description: 'Provides a paginated list of events for a single cash drawer shift.',
      operationId: 'ListCashDrawerShiftEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCashDrawerShiftEventsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CASH_DRAWER_READ'] }],
      summary: 'ListCashDrawerShiftEvents',
      tags: ['CashDrawers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ shift_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Deletes a set of [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)s based on the\nprovided list of target IDs and returns a set of successfully deleted IDs in\nthe response. Deletion is a cascading event such that all children of the\ntargeted object are also deleted. For example, deleting a CatalogItem will\nalso delete all of its [CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation)\nchildren.\n\n`BatchDeleteCatalogObjects` succeeds even if only a portion of the targeted\nIDs can be deleted. The response will only include IDs that were\nactually deleted.',
      operationId: 'BatchDeleteCatalogObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchDeleteCatalogObjectsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_WRITE'] }],
      summary: 'BatchDeleteCatalogObjects',
      tags: ['Catalog'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchDeleteCatalogObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-retrieve',
    describeRoute({
      description:
        'Returns a set of objects based on the provided ID.\nEach [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) returned in the set includes all of its\nchild information including: all of its\n[CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation) objects, references to\nits [CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects, and the ids of\nany [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to it.',
      operationId: 'BatchRetrieveCatalogObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchRetrieveCatalogObjectsResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_READ'] }],
      summary: 'BatchRetrieveCatalogObjects',
      tags: ['Catalog'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchRetrieveCatalogObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/batch-upsert',
    describeRoute({
      description:
        'Creates or updates up to 10,000 target objects based on the provided\nlist of objects. The target objects are grouped into batches and each batch is\ninserted/updated in an all-or-nothing manner. If an object within a batch is\nmalformed in some way, or violates a database constraint, the entire batch\ncontaining that item will be disregarded. However, other batches in the same\nrequest may still succeed. Each batch may contain up to 1,000 objects, and\nbatches will be processed in order as long as the total object count for the\nrequest (items, variations, modifier lists, discounts, and taxes) is no more\nthan 10,000.',
      operationId: 'BatchUpsertCatalogObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchUpsertCatalogObjectsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_WRITE'] }],
      summary: 'BatchUpsertCatalogObjects',
      tags: ['Catalog'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchUpsertCatalogObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/info',
    describeRoute({
      description:
        'Retrieves information about the Square Catalog API, such as batch size\nlimits that can be used by the `BatchUpsertCatalogObjects` endpoint.',
      operationId: 'CatalogInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogInfoResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_READ'] }],
      summary: 'CatalogInfo',
      tags: ['Catalog'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/list',
    describeRoute({
      description:
        'Returns a list of [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject)s that includes\nall objects of a set of desired types (for example, all [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\nand [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects) in the catalog. The `types` parameter\nis specified as a comma-separated list of valid [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) types:\n`ITEM`, `ITEM_VARIATION`, `MODIFIER`, `MODIFIER_LIST`, `CATEGORY`, `DISCOUNT`, `TAX`, `IMAGE`.\n\n__Important:__ ListCatalog does not return deleted catalog items. To retrieve\ndeleted catalog items, use [SearchCatalogObjects](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-objects)\nand set the `include_deleted_objects` attribute value to `true`.',
      operationId: 'ListCatalog',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCatalogResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_READ'] }],
      summary: 'ListCatalog',
      tags: ['Catalog'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates or updates the target [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject).',
      operationId: 'UpsertCatalogObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpsertCatalogObjectResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_WRITE'] }],
      summary: 'UpsertCatalogObject',
      tags: ['Catalog'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpsertCatalogObjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/object/:object_id',
    describeRoute({
      description:
        'Returns a single [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) as a\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) based on the provided ID. The returned\nobject includes all of the relevant [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\ninformation including: [CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation)\nchildren, references to its\n[CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects, and the ids of\nany [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to it.',
      operationId: 'RetrieveCatalogObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveCatalogObjectResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_READ'] }],
      summary: 'RetrieveCatalogObject',
      tags: ['Catalog'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ object_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Deletes a single [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) based on the\nprovided ID and returns the set of successfully deleted IDs in the response.\nDeletion is a cascading event such that all children of the targeted object\nare also deleted. For example, deleting a [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\nwill also delete all of its\n[CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation) children.',
      operationId: 'DeleteCatalogObject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteCatalogObjectResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_WRITE'] }],
      summary: 'DeleteCatalogObject',
      tags: ['Catalog'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ object_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/search',
    describeRoute({
      description:
        'Searches for [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) of any type by matching supported search attribute values,\nexcluding custom attribute values on items or item variations, against one or more of the specified query expressions.\n\nThis (`SearchCatalogObjects`) endpoint differs from the [SearchCatalogItems](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-items)\nendpoint in the following aspects:\n\n- `SearchCatalogItems` can only search for items or item variations, whereas `SearchCatalogObjects` can search for any type of catalog objects.\n- `SearchCatalogItems` supports the custom attribute query filters to return items or item variations that contain custom attribute values, where `SearchCatalogObjects` does not.\n- `SearchCatalogItems` does not support the `include_deleted_objects` filter to search for deleted items or item variations, whereas `SearchCatalogObjects` does.\n- The both endpoints have different call conventions, including the query filter formats.',
      operationId: 'SearchCatalogObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchCatalogObjectsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_READ'] }],
      summary: 'SearchCatalogObjects',
      tags: ['Catalog'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchCatalogObjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/search-catalog-items',
    describeRoute({
      description:
        'Searches for catalog items or item variations by matching supported search attribute values, including\ncustom attribute values, against one or more of the specified query expressions.\n\nThis (`SearchCatalogItems`) endpoint differs from the [SearchCatalogObjects](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-objects)\nendpoint in the following aspects:\n\n- `SearchCatalogItems` can only search for items or item variations, whereas `SearchCatalogObjects` can search for any type of catalog objects.\n- `SearchCatalogItems` supports the custom attribute query filters to return items or item variations that contain custom attribute values, where `SearchCatalogObjects` does not.\n- `SearchCatalogItems` does not support the `include_deleted_objects` filter to search for deleted items or item variations, whereas `SearchCatalogObjects` does.\n- The both endpoints use different call conventions, including the query filter formats.',
      operationId: 'SearchCatalogItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchCatalogItemsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_READ'] }],
      summary: 'SearchCatalogItems',
      tags: ['Catalog'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchCatalogItemsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/update-item-modifier-lists',
    describeRoute({
      description:
        'Updates the [CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects\nthat apply to the targeted [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) without having\nto perform an upsert on the entire item.',
      operationId: 'UpdateItemModifierLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateItemModifierListsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_WRITE'] }],
      summary: 'UpdateItemModifierLists',
      tags: ['Catalog'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateItemModifierListsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/update-item-taxes',
    describeRoute({
      description:
        'Updates the [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to the\ntargeted [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) without having to perform an\nupsert on the entire item.',
      operationId: 'UpdateItemTaxes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateItemTaxesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ITEMS_WRITE'] }],
      summary: 'UpdateItemTaxes',
      tags: ['Catalog'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateItemTaxesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    describeRoute({
      description:
        'Lists customer profiles associated with a Square account.\n\nUnder normal operating conditions, newly created or updated customer profiles become available\nfor the listing operation in well under 30 seconds. Occasionally, propagation of the new or updated\nprofiles can take closer to one minute or longer, especially during network incidents and outages.',
      operationId: 'ListCustomers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCustomersResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
      summary: 'ListCustomers',
      tags: ['Customers'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates a new customer for a business.\n\nYou must provide at least one of the following values in your request to this\nendpoint:\n\n- `given_name`\n- `family_name`\n- `company_name`\n- `email_address`\n- `phone_number`',
      operationId: 'CreateCustomer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCustomerResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'CreateCustomer',
      tags: ['Customers'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCustomerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/groups',
    describeRoute({
      description: 'Retrieves the list of customer groups of a business.',
      operationId: 'ListCustomerGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCustomerGroupsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
      summary: 'ListCustomerGroups',
      tags: ['CustomerGroups'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates a new customer group for a business.\n\nThe request must include the `name` value of the group.',
      operationId: 'CreateCustomerGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCustomerGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'CreateCustomerGroup',
      tags: ['CustomerGroups'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCustomerGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/groups/:group_id',
    describeRoute({
      description: 'Retrieves a specific customer group as identified by the `group_id` value.',
      operationId: 'RetrieveCustomerGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveCustomerGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
      summary: 'RetrieveCustomerGroup',
      tags: ['CustomerGroups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/groups/:group_id',
    describeRoute({
      description: 'Updates a customer group as identified by the `group_id` value.',
      operationId: 'UpdateCustomerGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateCustomerGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE', 'CUSTOMERS_READ'] }],
      summary: 'UpdateCustomerGroup',
      tags: ['CustomerGroups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateCustomerGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/groups/:group_id',
    describeRoute({
      description: 'Deletes a customer group as identified by the `group_id` value.',
      operationId: 'DeleteCustomerGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteCustomerGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'DeleteCustomerGroup',
      tags: ['CustomerGroups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/search',
    describeRoute({
      description:
        'Searches the customer profiles associated with a Square account using a supported query filter.\n\nCalling `SearchCustomers` without any explicit query filter returns all\ncustomer profiles ordered alphabetically based on `given_name` and\n`family_name`.\n\nUnder normal operating conditions, newly created or updated customer profiles become available\nfor the search operation in well under 30 seconds. Occasionally, propagation of the new or updated\nprofiles can take closer to one minute or longer, especially during network incidents and outages.',
      operationId: 'SearchCustomers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchCustomersResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
      summary: 'SearchCustomers',
      tags: ['Customers'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchCustomersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/segments',
    describeRoute({
      description: 'Retrieves the list of customer segments of a business.',
      operationId: 'ListCustomerSegments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCustomerSegmentsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
      summary: 'ListCustomerSegments',
      tags: ['CustomerSegments'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieves a specific customer segment as identified by the `segment_id` value.',
      operationId: 'RetrieveCustomerSegment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveCustomerSegmentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
      summary: 'RetrieveCustomerSegment',
      tags: ['CustomerSegments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customer_id',
    describeRoute({
      description: 'Returns details for a single customer.',
      operationId: 'RetrieveCustomer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveCustomerResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_READ'] }],
      summary: 'RetrieveCustomer',
      tags: ['Customers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id',
    describeRoute({
      description:
        'Updates a customer profile. To change an attribute, specify the new value. To remove an attribute, specify the value as an empty string or empty object.\n\nAs a best practice, you should include the `version` field in the request to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. The value must be set to the current version of the customer profile.\n\nTo update a customer profile that was created by merging existing profiles, you must use the ID of the newly created profile.\n\nYou cannot use this endpoint to change cards on file. To make changes, use the [Cards API](https://developer.squareup.com/reference/square_2021-08-18/cards-api) or [Gift Cards API](https://developer.squareup.com/reference/square_2021-08-18/gift-cards-api).',
      operationId: 'UpdateCustomer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateCustomerResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'UpdateCustomer',
      tags: ['Customers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateCustomerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id',
    describeRoute({
      description:
        'Deletes a customer profile from a business. This operation also unlinks any associated cards on file. \n\nAs a best practice, you should include the `version` field in the request to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. The value must be set to the current version of the customer profile. \n\nTo delete a customer profile that was created by merging existing profiles, you must use the ID of the newly created profile.',
      operationId: 'DeleteCustomer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteCustomerResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'DeleteCustomer',
      tags: ['Customers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Adds a card on file to an existing customer.\n\nAs with charges, calls to `CreateCustomerCard` are idempotent. Multiple\ncalls with the same card nonce return the same card record that was created\nwith the provided nonce during the _first_ call.',
      operationId: 'CreateCustomerCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCustomerCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'CreateCustomerCard',
      tags: ['Customers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateCustomerCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/cards/:card_id',
    describeRoute({
      description: 'Removes a card on file from a customer.',
      operationId: 'DeleteCustomerCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteCustomerCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'DeleteCustomerCard',
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, card_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customers/:customer_id/groups/:group_id',
    describeRoute({
      description:
        'Adds a group membership to a customer.\n\nThe customer is identified by the `customer_id` value\nand the customer group is identified by the `group_id` value.',
      operationId: 'AddGroupToCustomer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddGroupToCustomerResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'AddGroupToCustomer',
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customer_id/groups/:group_id',
    describeRoute({
      description:
        'Removes a group membership from a customer.\n\nThe customer is identified by the `customer_id` value\nand the customer group is identified by the `group_id` value.',
      operationId: 'RemoveGroupFromCustomer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveGroupFromCustomerResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['CUSTOMERS_WRITE'] }],
      summary: 'RemoveGroupFromCustomer',
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, group_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/devices/codes',
    describeRoute({
      description: 'Lists all DeviceCodes associated with the merchant.',
      operationId: 'ListDeviceCodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDeviceCodesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DEVICE_CREDENTIAL_MANAGEMENT'] }],
      summary: 'ListDeviceCodes',
      tags: ['Devices'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates a DeviceCode that can be used to login to a Square Terminal device to enter the connected\nterminal mode.',
      operationId: 'CreateDeviceCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDeviceCodeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DEVICE_CREDENTIAL_MANAGEMENT'] }],
      summary: 'CreateDeviceCode',
      tags: ['Devices'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDeviceCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/devices/codes/:id',
    describeRoute({
      description: 'Retrieves DeviceCode with the associated ID.',
      operationId: 'GetDeviceCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDeviceCodeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DEVICE_CREDENTIAL_MANAGEMENT'] }],
      summary: 'GetDeviceCode',
      tags: ['Devices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes',
    describeRoute({
      description: 'Returns a list of disputes associated with a particular account.',
      operationId: 'ListDisputes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDisputesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DISPUTES_READ'] }],
      summary: 'ListDisputes',
      tags: ['Disputes'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns details about a specific dispute.',
      operationId: 'RetrieveDispute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveDisputeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DISPUTES_READ'] }],
      summary: 'RetrieveDispute',
      tags: ['Disputes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/accept',
    describeRoute({
      description:
        'Accepts the loss on a dispute. Square returns the disputed amount to the cardholder and\nupdates the dispute state to ACCEPTED.\n\nSquare debits the disputed amount from the seller’s Square account. If the Square account\ndoes not have sufficient funds, Square debits the associated bank account.',
      operationId: 'AcceptDispute',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AcceptDisputeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DISPUTES_WRITE'] }],
      summary: 'AcceptDispute',
      tags: ['Disputes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence',
    describeRoute({
      description: 'Returns a list of evidence associated with a dispute.',
      operationId: 'ListDisputeEvidence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDisputeEvidenceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DISPUTES_READ'] }],
      summary: 'ListDisputeEvidence',
      tags: ['Disputes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/evidence-text',
    describeRoute({
      description: 'Uploads text to use as evidence for a dispute challenge.',
      operationId: 'CreateDisputeEvidenceText',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDisputeEvidenceTextResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DISPUTES_WRITE'] }],
      summary: 'CreateDisputeEvidenceText',
      tags: ['Disputes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateDisputeEvidenceTextRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    describeRoute({
      description:
        'Returns the evidence metadata specified by the evidence ID in the request URL path\n\nYou must maintain a copy of the evidence you upload if you want to reference it later. You cannot\ndownload the evidence after you upload it.',
      operationId: 'RetrieveDisputeEvidence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveDisputeEvidenceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DISPUTES_READ'] }],
      summary: 'RetrieveDisputeEvidence',
      tags: ['Disputes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dispute_id: Schema.String, evidence_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    describeRoute({
      description:
        'Removes specified evidence from a dispute.\n\nSquare does not send the bank any evidence that is removed. Also, you cannot remove evidence after\nsubmitting it to the bank using [SubmitEvidence](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/submit-evidence).',
      operationId: 'DeleteDisputeEvidence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteDisputeEvidenceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DISPUTES_WRITE'] }],
      summary: 'DeleteDisputeEvidence',
      tags: ['Disputes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dispute_id: Schema.String, evidence_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:dispute_id/submit-evidence',
    describeRoute({
      description:
        "Submits evidence to the cardholder's bank.\n\nBefore submitting evidence, Square compiles all available evidence. This includes evidence uploaded\nusing the [CreateDisputeEvidenceFile](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/create-dispute-evidence-file) and\n[CreateDisputeEvidenceText](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/create-dispute-evidence-text) endpoints and\nevidence automatically provided by Square, when available.",
      operationId: 'SubmitEvidence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubmitEvidenceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['DISPUTES_WRITE'] }],
      summary: 'SubmitEvidence',
      tags: ['Disputes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/employees',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListEmployeesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'ListEmployees',
      tags: ['Employees'],
    }),
    validator(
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
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveEmployeeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'RetrieveEmployee',
      tags: ['Employees'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/gift-cards',
    describeRoute({
      description:
        'Lists all gift cards. You can specify optional filters to retrieve \na subset of the gift cards.',
      operationId: 'ListGiftCards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListGiftCardsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
      summary: 'ListGiftCards',
      tags: ['GiftCards'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates a digital gift card or registers a physical (plastic) gift card. You must activate the gift card before \nit can be used for payment. For more information, see \n[Selling gift cards](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#selling-square-gift-cards).',
      operationId: 'CreateGiftCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateGiftCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_WRITE'] }],
      summary: 'CreateGiftCard',
      tags: ['GiftCards'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateGiftCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/gift-cards/activities',
    describeRoute({
      description:
        "Lists gift card activities. By default, you get gift card activities for all\ngift cards in the seller's account. You can optionally specify query parameters to\nfilter the list. For example, you can get a list of gift card activities for a gift card,\nfor all gift cards in a specific region, or for activities within a time window.",
      operationId: 'ListGiftCardActivities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListGiftCardActivitiesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
      summary: 'ListGiftCardActivities',
      tags: ['GiftCardActivities'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates a gift card activity. For more information, see \n[GiftCardActivity](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#giftcardactivity) and \n[Using activated gift cards](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#using-activated-gift-cards).',
      operationId: 'CreateGiftCardActivity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateGiftCardActivityResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_WRITE'] }],
      summary: 'CreateGiftCardActivity',
      tags: ['GiftCardActivities'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateGiftCardActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/from-gan',
    describeRoute({
      description: 'Retrieves a gift card using the gift card account number (GAN).',
      operationId: 'RetrieveGiftCardFromGAN',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveGiftCardFromGANResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
      summary: 'RetrieveGiftCardFromGAN',
      tags: ['GiftCards'],
    }),
    validator('json', Schema.toStandardSchemaV1(RetrieveGiftCardFromGANRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/from-nonce',
    describeRoute({
      description:
        'Retrieves a gift card using a nonce (a secure token) that represents the gift card.',
      operationId: 'RetrieveGiftCardFromNonce',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveGiftCardFromNonceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
      summary: 'RetrieveGiftCardFromNonce',
      tags: ['GiftCards'],
    }),
    validator('json', Schema.toStandardSchemaV1(RetrieveGiftCardFromNonceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/link-customer',
    describeRoute({
      description: 'Links a customer to a gift card',
      operationId: 'LinkCustomerToGiftCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LinkCustomerToGiftCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_WRITE'] }],
      summary: 'LinkCustomerToGiftCard',
      tags: ['GiftCards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ gift_card_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LinkCustomerToGiftCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/gift-cards/:gift_card_id/unlink-customer',
    describeRoute({
      description: 'Unlinks a customer from a gift card',
      operationId: 'UnlinkCustomerFromGiftCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnlinkCustomerFromGiftCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_WRITE'] }],
      summary: 'UnlinkCustomerFromGiftCard',
      tags: ['GiftCards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ gift_card_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UnlinkCustomerFromGiftCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/gift-cards/:id',
    describeRoute({
      description: 'Retrieves a gift card using its ID.',
      operationId: 'RetrieveGiftCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveGiftCardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['GIFTCARDS_READ'] }],
      summary: 'RetrieveGiftCard',
      tags: ['GiftCards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/adjustment/:adjustment_id',
    describeRoute({
      description:
        'Deprecated version of [RetrieveInventoryAdjustment](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/retrieve-inventory-adjustment) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedRetrieveInventoryAdjustment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RetrieveInventoryAdjustmentResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'DeprecatedRetrieveInventoryAdjustment',
      tags: ['Inventory'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ adjustment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/adjustments/:adjustment_id',
    describeRoute({
      description:
        'Returns the [InventoryAdjustment](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryAdjustment) object\nwith the provided `adjustment_id`.',
      operationId: 'RetrieveInventoryAdjustment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RetrieveInventoryAdjustmentResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'RetrieveInventoryAdjustment',
      tags: ['Inventory'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ adjustment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-change',
    describeRoute({
      description:
        'Deprecated version of [BatchChangeInventory](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-change-inventory) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedBatchChangeInventory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchChangeInventoryResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_WRITE'] }],
      summary: 'DeprecatedBatchChangeInventory',
      tags: ['Inventory'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchChangeInventoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-retrieve-changes',
    describeRoute({
      description:
        'Deprecated version of [BatchRetrieveInventoryChanges](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-changes) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedBatchRetrieveInventoryChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'DeprecatedBatchRetrieveInventoryChanges',
      tags: ['Inventory'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/batch-retrieve-counts',
    describeRoute({
      description:
        'Deprecated version of [BatchRetrieveInventoryCounts](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-counts) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedBatchRetrieveInventoryCounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'DeprecatedBatchRetrieveInventoryCounts',
      tags: ['Inventory'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/changes/batch-create',
    describeRoute({
      description:
        'Applies adjustments and counts to the provided item quantities.\n\nOn success: returns the current calculated counts for all objects\nreferenced in the request.\nOn failure: returns a list of related errors.',
      operationId: 'BatchChangeInventory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchChangeInventoryResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_WRITE'] }],
      summary: 'BatchChangeInventory',
      tags: ['Inventory'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchChangeInventoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/changes/batch-retrieve',
    describeRoute({
      description:
        'Returns historical physical counts and adjustments based on the\nprovided filter criteria.\n\nResults are paginated and sorted in ascending order according their\n`occurred_at` timestamp (oldest first).\n\nBatchRetrieveInventoryChanges is a catch-all query endpoint for queries\nthat cannot be handled by other, simpler endpoints.',
      operationId: 'BatchRetrieveInventoryChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'BatchRetrieveInventoryChanges',
      tags: ['Inventory'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/inventory/counts/batch-retrieve',
    describeRoute({
      description:
        'Returns current counts for the provided\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject)s at the requested\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s.\n\nResults are paginated and sorted in descending order according to their\n`calculated_at` timestamp (newest first).\n\nWhen `updated_after` is specified, only counts that have changed since that\ntime (based on the server timestamp for the most recent change) are\nreturned. This allows clients to perform a "sync" operation, for example\nin response to receiving a Webhook notification.',
      operationId: 'BatchRetrieveInventoryCounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'BatchRetrieveInventoryCounts',
      tags: ['Inventory'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-count/:physical_count_id',
    describeRoute({
      description:
        'Deprecated version of [RetrieveInventoryPhysicalCount](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/retrieve-inventory-physical-count) after the endpoint URL \nis updated to conform to the standard convention.',
      operationId: 'DeprecatedRetrieveInventoryPhysicalCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RetrieveInventoryPhysicalCountResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'DeprecatedRetrieveInventoryPhysicalCount',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ physical_count_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/physical-counts/:physical_count_id',
    describeRoute({
      description:
        'Returns the [InventoryPhysicalCount](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryPhysicalCount)\nobject with the provided `physical_count_id`.',
      operationId: 'RetrieveInventoryPhysicalCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RetrieveInventoryPhysicalCountResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'RetrieveInventoryPhysicalCount',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ physical_count_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/transfers/:transfer_id',
    describeRoute({
      description:
        'Returns the [InventoryTransfer](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryTransfer) object\nwith the provided `transfer_id`.',
      operationId: 'RetrieveInventoryTransfer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveInventoryTransferResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'RetrieveInventoryTransfer',
      tags: ['Inventory'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transfer_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/inventory/:catalog_object_id',
    describeRoute({
      description:
        'Retrieves the current calculated stock count for a given\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) at a given set of\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s. Responses are paginated and unsorted.\nFor more sophisticated queries, use a batch endpoint.',
      operationId: 'RetrieveInventoryCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveInventoryCountResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'RetrieveInventoryCount',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ catalog_object_id: Schema.String })),
    ),
    validator(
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
    describeRoute({
      description:
        'Returns a set of physical counts and inventory adjustments for the\nprovided [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) at the requested\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s. \n\nYou can achieve the same result by calling [BatchRetrieveInventoryChanges](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-changes) \nand having the `catalog_object_ids` list contain a single element of the `CatalogObject` ID.\n\nResults are paginated and sorted in descending order according to their\n`occurred_at` timestamp (newest first).\n\nThere are no limits on how far back the caller can page. This endpoint can be \nused to display recent changes for a specific item. For more\nsophisticated queries, use a batch endpoint.',
      operationId: 'RetrieveInventoryChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveInventoryChangesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVENTORY_READ'] }],
      summary: 'RetrieveInventoryChanges',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ catalog_object_id: Schema.String })),
    ),
    validator(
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
    describeRoute({
      description:
        'Returns a list of invoices for a given location. The response \nis paginated. If truncated, the response includes a `cursor` that you    \nuse in a subsequent request to retrieve the next set of invoices.',
      operationId: 'ListInvoices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListInvoicesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVOICES_READ'] }],
      summary: 'ListInvoices',
      tags: ['Invoices'],
    }),
    validator(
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
    describeRoute({
      description:
        "Creates a draft [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) \nfor an order created using the Orders API.\n\nA draft invoice remains in your account and no action is taken. \nYou must publish the invoice before Square can process it (send it to the customer's email address or charge the customer’s card on file).",
      operationId: 'CreateInvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateInvoiceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
      summary: 'CreateInvoice',
      tags: ['Invoices'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/search',
    describeRoute({
      description:
        'Searches for invoices from a location specified in \nthe filter. You can optionally specify customers in the filter for whom to \nretrieve invoices. In the current implementation, you can only specify one location and \noptionally one customer.\n\nThe response is paginated. If truncated, the response includes a `cursor` \nthat you use in a subsequent request to retrieve the next set of invoices.',
      operationId: 'SearchInvoices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchInvoicesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVOICES_READ'] }],
      summary: 'SearchInvoices',
      tags: ['Invoices'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchInvoicesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices/:invoice_id',
    describeRoute({
      description: 'Retrieves an invoice by invoice ID.',
      operationId: 'GetInvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetInvoiceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['INVOICES_READ'] }],
      summary: 'GetInvoice',
      tags: ['Invoices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/invoices/:invoice_id',
    describeRoute({
      description:
        'Updates an invoice by modifying fields, clearing fields, or both. For most updates, you can use a sparse \n`Invoice` object to add fields or change values and use the `fields_to_clear` field to specify fields to clear. \nHowever, some restrictions apply. For example, you cannot change the `order_id` or `location_id` field and you \nmust provide the complete `custom_fields` list to update a custom field. Published invoices have additional restrictions.',
      operationId: 'UpdateInvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateInvoiceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
      summary: 'UpdateInvoice',
      tags: ['Invoices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/invoices/:invoice_id',
    describeRoute({
      description:
        'Deletes the specified invoice. When an invoice is deleted, the \nassociated order status changes to CANCELED. You can only delete a draft \ninvoice (you cannot delete a published invoice, including one that is scheduled for processing).',
      operationId: 'DeleteInvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteInvoiceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
      summary: 'DeleteInvoice',
      tags: ['Invoices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Cancels an invoice. The seller cannot collect payments for \nthe canceled invoice.\n\nYou cannot cancel an invoice in the `DRAFT` state or in a terminal state: `PAID`, `REFUNDED`, `CANCELED`, or `FAILED`.',
      operationId: 'CancelInvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelInvoiceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
      summary: 'CancelInvoice',
      tags: ['Invoices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CancelInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/invoices/:invoice_id/publish',
    describeRoute({
      description:
        "Publishes the specified draft invoice. \n\nAfter an invoice is published, Square \nfollows up based on the invoice configuration. For example, Square \nsends the invoice to the customer's email address, charges the customer's card on file, or does \nnothing. Square also makes the invoice available on a Square-hosted invoice page. \n\nThe invoice `status` also changes from `DRAFT` to a status \nbased on the invoice configuration. For example, the status changes to `UNPAID` if \nSquare emails the invoice or `PARTIALLY_PAID` if Square charge a card on file for a portion of the \ninvoice amount.",
      operationId: 'PublishInvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublishInvoiceResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_WRITE', 'INVOICES_WRITE'] }],
      summary: 'PublishInvoice',
      tags: ['Invoices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PublishInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/break-types',
    describeRoute({
      description: 'Returns a paginated list of `BreakType` instances for a business.',
      operationId: 'ListBreakTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListBreakTypesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_SETTINGS_READ'] }],
      summary: 'ListBreakTypes',
      tags: ['Labor'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates a new `BreakType`.\n\nA `BreakType` is a template for creating `Break` objects.\nYou must provide the following values in your request to this\nendpoint:\n\n- `location_id`\n- `break_name`\n- `expected_duration`\n- `is_paid`\n\nYou can only have three `BreakType` instances per location. If you attempt to add a fourth\n`BreakType` for a location, an `INVALID_REQUEST_ERROR` "Exceeded limit of 3 breaks per location."\nis returned.',
      operationId: 'CreateBreakType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBreakTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_SETTINGS_WRITE'] }],
      summary: 'CreateBreakType',
      tags: ['Labor'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateBreakTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/break-types/:id',
    describeRoute({
      description: 'Returns a single `BreakType` specified by `id`.',
      operationId: 'GetBreakType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBreakTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_SETTINGS_READ'] }],
      summary: 'GetBreakType',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/break-types/:id',
    describeRoute({
      description: 'Updates an existing `BreakType`.',
      operationId: 'UpdateBreakType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateBreakTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_SETTINGS_WRITE', 'TIMECARDS_SETTINGS_READ'] }],
      summary: 'UpdateBreakType',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateBreakTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/labor/break-types/:id',
    describeRoute({
      description:
        'Deletes an existing `BreakType`.\n\nA `BreakType` can be deleted even if it is referenced from a `Shift`.',
      operationId: 'DeleteBreakType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteBreakTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_SETTINGS_WRITE'] }],
      summary: 'DeleteBreakType',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/employee-wages',
    describeRoute({
      description: 'Returns a paginated list of `EmployeeWage` instances for a business.',
      operationId: 'ListEmployeeWages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListEmployeeWagesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'ListEmployeeWages',
      tags: ['Labor'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns a single `EmployeeWage` specified by `id`.',
      operationId: 'GetEmployeeWage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetEmployeeWageResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'GetEmployeeWage',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/labor/shifts',
    describeRoute({
      description:
        'Creates a new `Shift`.\n\nA `Shift` represents a complete workday for a single employee.\nYou must provide the following values in your request to this\nendpoint:\n\n- `location_id`\n- `employee_id`\n- `start_at`\n\nAn attempt to create a new `Shift` can result in a `BAD_REQUEST` error when:\n- The `status` of the new `Shift` is `OPEN` and the employee has another\nshift with an `OPEN` status.\n- The `start_at` date is in the future.\n- The `start_at` or `end_at` date overlaps another shift for the same employee.\n- The `Break` instances are set in the request and a break `start_at`\nis before the `Shift.start_at`, a break `end_at` is after\nthe `Shift.end_at`, or both.',
      operationId: 'CreateShift',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateShiftResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_WRITE'] }],
      summary: 'CreateShift',
      tags: ['Labor'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateShiftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/labor/shifts/search',
    describeRoute({
      description:
        'Returns a paginated list of `Shift` records for a business.\nThe list to be returned can be filtered by:\n- Location IDs.\n- Employee IDs.\n- Shift status (`OPEN` and `CLOSED`).\n- Shift start.\n- Shift end.\n- Workday details.\n\nThe list can be sorted by:\n- `start_at`.\n- `end_at`.\n- `created_at`.\n- `updated_at`.',
      operationId: 'SearchShifts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchShiftsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_READ'] }],
      summary: 'SearchShifts',
      tags: ['Labor'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchShiftsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/shifts/:id',
    describeRoute({
      description: 'Returns a single `Shift` specified by `id`.',
      operationId: 'GetShift',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetShiftResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_READ'] }],
      summary: 'GetShift',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/labor/shifts/:id',
    describeRoute({
      description:
        'Updates an existing `Shift`.\n\nWhen adding a `Break` to a `Shift`, any earlier `Break` instances in the `Shift` have\nthe `end_at` property set to a valid RFC-3339 datetime string.\n\nWhen closing a `Shift`, all `Break` instances in the `Shift` must be complete with `end_at`\nset on each `Break`.',
      operationId: 'UpdateShift',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateShiftResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_WRITE', 'TIMECARDS_READ'] }],
      summary: 'UpdateShift',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateShiftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/labor/shifts/:id',
    describeRoute({
      description: 'Deletes a `Shift`.',
      operationId: 'DeleteShift',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteShiftResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_WRITE'] }],
      summary: 'DeleteShift',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/team-member-wages',
    describeRoute({
      description: 'Returns a paginated list of `TeamMemberWage` instances for a business.',
      operationId: 'ListTeamMemberWages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTeamMemberWagesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'ListTeamMemberWages',
      tags: ['Labor'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns a single `TeamMemberWage` specified by `id `.',
      operationId: 'GetTeamMemberWage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTeamMemberWageResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'GetTeamMemberWage',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/labor/workweek-configs',
    describeRoute({
      description: 'Returns a list of `WorkweekConfig` instances for a business.',
      operationId: 'ListWorkweekConfigs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWorkweekConfigsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_SETTINGS_READ'] }],
      summary: 'ListWorkweekConfigs',
      tags: ['Labor'],
    }),
    validator(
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
    describeRoute({
      description: 'Updates a `WorkweekConfig`.',
      operationId: 'UpdateWorkweekConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateWorkweekConfigResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['TIMECARDS_SETTINGS_WRITE', 'TIMECARDS_SETTINGS_READ'] }],
      summary: 'UpdateWorkweekConfig',
      tags: ['Labor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWorkweekConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations',
    describeRoute({
      description:
        'Provides information of all locations of a business.\n\nMany Square API endpoints require a `location_id` parameter.\nThe `id` field of the [`Location`](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) objects returned by this\nendpoint correspond to that `location_id` parameter.',
      operationId: 'ListLocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListLocationsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['MERCHANT_PROFILE_READ'] }],
      summary: 'ListLocations',
      tags: ['Locations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations',
    describeRoute({
      description: 'Creates a location.',
      operationId: 'CreateLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLocationResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['MERCHANT_PROFILE_WRITE'] }],
      summary: 'CreateLocation',
      tags: ['Locations'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateLocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id',
    describeRoute({
      description:
        'Retrieves details of a location. You can specify "main" \nas the location ID to retrieve details of the \nmain location.',
      operationId: 'RetrieveLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveLocationResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['MERCHANT_PROFILE_READ'] }],
      summary: 'RetrieveLocation',
      tags: ['Locations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/locations/:location_id',
    describeRoute({
      description: 'Updates a location.',
      operationId: 'UpdateLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateLocationResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['MERCHANT_PROFILE_WRITE'] }],
      summary: 'UpdateLocation',
      tags: ['Locations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateLocationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/checkouts',
    describeRoute({
      description:
        'Links a `checkoutId` to a `checkout_page_url` that customers are\ndirected to in order to provide their payment information using a\npayment processing workflow hosted on connect.squareup.com.',
      operationId: 'CreateCheckout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCheckoutResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE', 'ORDERS_WRITE'] }],
      summary: 'CreateCheckout',
      tags: ['Checkout'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateCheckoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/refunds',
    describeRoute({
      description:
        "Lists refunds for one of a business's locations.\n\nIn addition to full or partial tender refunds processed through Square APIs,\nrefunds may result from itemized returns or exchanges through Square's\nPoint of Sale applications.\n\nRefunds with a `status` of `PENDING` are not currently included in this\nendpoint's response.\n\nMax results per [page](https://developer.squareup.com/docs/working-with-apis/pagination): 50",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListRefundsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'ListRefunds',
      tags: ['Transactions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Lists transactions for a particular location.\n\nTransactions include payment information from sales and exchanges and refund\ninformation from returns and exchanges.\n\nMax results per [page](https://developer.squareup.com/docs/working-with-apis/pagination): 50',
      operationId: 'ListTransactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTransactionsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'ListTransactions',
      tags: ['Transactions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        "Charges a card represented by a card nonce or a customer's card on file.\n\nYour request to this endpoint must include _either_:\n\n- A value for the `card_nonce` parameter (to charge a card payment token generated\nwith the Web Payments SDK)\n- Values for the `customer_card_id` and `customer_id` parameters (to charge\na customer's card on file)\n\nIn order for an eCommerce payment to potentially qualify for\n[Square chargeback protection](https://squareup.com/help/article/5394), you\n_must_ provide values for the following parameters in your request:\n\n- `buyer_email_address`\n- At least one of `billing_address` or `shipping_address`\n\nWhen this response is returned, the amount of Square's processing fee might not yet be\ncalculated. To obtain the processing fee, wait about ten seconds and call\n[RetrieveTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/retrieve-transaction). See the `processing_fee_money`\nfield of each [Tender included](https://developer.squareup.com/reference/square_2021-08-18/objects/Tender) in the transaction.",
      operationId: 'Charge',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChargeResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'Charge',
      tags: ['Transactions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ChargeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/locations/:location_id/transactions/:transaction_id',
    describeRoute({
      description: 'Retrieves details for a single transaction.',
      operationId: 'RetrieveTransaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveTransactionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'RetrieveTransaction',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/capture',
    describeRoute({
      description:
        'Captures a transaction that was created with the [Charge](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/charge)\nendpoint with a `delay_capture` value of `true`.\n\n\nSee [Delayed capture transactions](https://developer.squareup.com/docs/payments/transactions/overview#delayed-capture)\nfor more information.',
      operationId: 'CaptureTransaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CaptureTransactionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CaptureTransaction',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/refund',
    describeRoute({
      description:
        'Initiates a refund for a previously charged tender.\n\nYou must issue a refund within 120 days of the associated payment. See\n[this article](https://squareup.com/help/us/en/article/5060) for more information\non refund behavior.\n\nNOTE: Card-present transactions with Interac credit cards **cannot be\nrefunded using the Connect API**. Interac transactions must refunded\nin-person (e.g., dipping the card using POS app).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateRefundResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CreateRefund',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/void',
    describeRoute({
      description:
        'Cancels a transaction that was created with the [Charge](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/charge)\nendpoint with a `delay_capture` value of `true`.\n\n\nSee [Delayed capture transactions](https://developer.squareup.com/docs/payments/transactions/overview#delayed-capture)\nfor more information.',
      operationId: 'VoidTransaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoidTransactionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'VoidTransaction',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts',
    describeRoute({
      description:
        'Creates a loyalty account. To create a loyalty account, you must provide the `program_id` and a `mapping` with the `phone_number` of the buyer.',
      operationId: 'CreateLoyaltyAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLoyaltyAccountResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
      summary: 'CreateLoyaltyAccount',
      tags: ['Loyalty'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateLoyaltyAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/search',
    describeRoute({
      description:
        'Searches for loyalty accounts in a loyalty program.  \n\nYou can search for a loyalty account using the phone number or customer ID associated with the account. To return all loyalty accounts, specify an empty `query` object or omit it entirely.  \n\nSearch results are sorted by `created_at` in ascending order.',
      operationId: 'SearchLoyaltyAccounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchLoyaltyAccountsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_READ'] }],
      summary: 'SearchLoyaltyAccounts',
      tags: ['Loyalty'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchLoyaltyAccountsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/accounts/:account_id',
    describeRoute({
      description: 'Retrieves a loyalty account.',
      operationId: 'RetrieveLoyaltyAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveLoyaltyAccountResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_READ'] }],
      summary: 'RetrieveLoyaltyAccount',
      tags: ['Loyalty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/accumulate',
    describeRoute({
      description:
        "Adds points to a loyalty account.\n\n- If you are using the Orders API to manage orders, you only provide the `order_id`. \nThe endpoint reads the order to compute points to add to the buyer's account.\n- If you are not using the Orders API to manage orders, \nyou first perform a client-side computation to compute the points.  \nFor spend-based and visit-based programs, you can first call \n[CalculateLoyaltyPoints](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/calculate-loyalty-points) to compute the points  \nthat you provide to this endpoint. \n\n__Note:__ The country of the seller's Square account determines whether tax is included in the purchase amount when accruing points for spend-based and visit-based programs. \nFor more information, see [Availability of Square Loyalty](https://developer.squareup.com/docs/loyalty-api/overview#loyalty-market-availability).",
      operationId: 'AccumulateLoyaltyPoints',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccumulateLoyaltyPointsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
      summary: 'AccumulateLoyaltyPoints',
      tags: ['Loyalty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccumulateLoyaltyPointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/accounts/:account_id/adjust',
    describeRoute({
      description:
        "Adds points to or subtracts points from a buyer's account. \n\nUse this endpoint only when you need to manually adjust points. Otherwise, in your application flow, you call \n[AccumulateLoyaltyPoints](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/accumulate-loyalty-points) \nto add points when a buyer pays for the purchase.",
      operationId: 'AdjustLoyaltyPoints',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdjustLoyaltyPointsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
      summary: 'AdjustLoyaltyPoints',
      tags: ['Loyalty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AdjustLoyaltyPointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/events/search',
    describeRoute({
      description:
        "Searches for loyalty events.\n\nA Square loyalty program maintains a ledger of events that occur during the lifetime of a \nbuyer's loyalty account. Each change in the point balance \n(for example, points earned, points redeemed, and points expired) is \nrecorded in the ledger. Using this endpoint, you can search the ledger for events.\n\nSearch results are sorted by `created_at` in descending order.",
      operationId: 'SearchLoyaltyEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchLoyaltyEventsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_READ'] }],
      summary: 'SearchLoyaltyEvents',
      tags: ['Loyalty'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchLoyaltyEventsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/programs',
    describeRoute({
      description:
        "Returns a list of loyalty programs in the seller's account.\nLoyalty programs define how buyers can earn points and redeem points for rewards. Square sellers can have only one loyalty program, which is created and managed from the Seller Dashboard. For more information, see [Loyalty Program Overview](https://developer.squareup.com/docs/loyalty/overview).\n\n\nReplaced with [RetrieveLoyaltyProgram](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/retrieve-loyalty-program) when used with the keyword `main`.",
      operationId: 'ListLoyaltyPrograms',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListLoyaltyProgramsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_READ'] }],
      summary: 'ListLoyaltyPrograms',
      tags: ['Loyalty'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/programs/:program_id',
    describeRoute({
      description:
        "Retrieves the loyalty program in a seller's account, specified by the program ID or the keyword `main`. \n\nLoyalty programs define how buyers can earn points and redeem points for rewards. Square sellers can have only one loyalty program, which is created and managed from the Seller Dashboard. For more information, see [Loyalty Program Overview](https://developer.squareup.com/docs/loyalty/overview).",
      operationId: 'RetrieveLoyaltyProgram',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveLoyaltyProgramResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_READ'] }],
      summary: 'RetrieveLoyaltyProgram',
      tags: ['Loyalty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ program_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/programs/:program_id/calculate',
    describeRoute({
      description:
        "Calculates the points a purchase earns.\n\n- If you are using the Orders API to manage orders, you provide `order_id` in the request. The \nendpoint calculates the points by reading the order.\n- If you are not using the Orders API to manage orders, you provide the purchase amount in \nthe request for the endpoint to calculate the points.\n\nAn application might call this endpoint to show the points that a buyer can earn with the \nspecific purchase.\n\n__Note:__ The country of the seller's Square account determines whether tax is included in the purchase amount when accruing points for spend-based and visit-based programs. \nFor more information, see [Availability of Square Loyalty](https://developer.squareup.com/docs/loyalty-api/overview#loyalty-market-availability).",
      operationId: 'CalculateLoyaltyPoints',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CalculateLoyaltyPointsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_READ'] }],
      summary: 'CalculateLoyaltyPoints',
      tags: ['Loyalty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ program_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CalculateLoyaltyPointsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards',
    describeRoute({
      description:
        'Creates a loyalty reward. In the process, the endpoint does following:\n\n- Uses the `reward_tier_id` in the request to determine the number of points \nto lock for this reward. \n- If the request includes `order_id`, it adds the reward and related discount to the order. \n\nAfter a reward is created, the points are locked and \nnot available for the buyer to redeem another reward.',
      operationId: 'CreateLoyaltyReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLoyaltyRewardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
      summary: 'CreateLoyaltyReward',
      tags: ['Loyalty'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateLoyaltyRewardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards/search',
    describeRoute({
      description:
        'Searches for loyalty rewards in a loyalty account. \n\nIn the current implementation, the endpoint supports search by the reward `status`.\n\nIf you know a reward ID, use the \n[RetrieveLoyaltyReward](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/retrieve-loyalty-reward) endpoint.\n\nSearch results are sorted by `updated_at` in descending order.',
      operationId: 'SearchLoyaltyRewards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchLoyaltyRewardsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_READ'] }],
      summary: 'SearchLoyaltyRewards',
      tags: ['Loyalty'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchLoyaltyRewardsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/loyalty/rewards/:reward_id',
    describeRoute({
      description: 'Retrieves a loyalty reward.',
      operationId: 'RetrieveLoyaltyReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveLoyaltyRewardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_READ'] }],
      summary: 'RetrieveLoyaltyReward',
      tags: ['Loyalty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reward_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/loyalty/rewards/:reward_id',
    describeRoute({
      description:
        'Deletes a loyalty reward by doing the following:\n\n- Returns the loyalty points back to the loyalty account.\n- If an order ID was specified when the reward was created \n(see [CreateLoyaltyReward](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/create-loyalty-reward)), \nit updates the order by removing the reward and related \ndiscounts.\n\nYou cannot delete a reward that has reached the terminal state (REDEEMED).',
      operationId: 'DeleteLoyaltyReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteLoyaltyRewardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
      summary: 'DeleteLoyaltyReward',
      tags: ['Loyalty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reward_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/loyalty/rewards/:reward_id/redeem',
    describeRoute({
      description:
        'Redeems a loyalty reward.\n\nThe endpoint sets the reward to the `REDEEMED` terminal state. \n\nIf you are using your own order processing system (not using the \nOrders API), you call this endpoint after the buyer paid for the \npurchase.\n\nAfter the reward reaches the terminal state, it cannot be deleted. \nIn other words, points used for the reward cannot be returned \nto the account.',
      operationId: 'RedeemLoyaltyReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RedeemLoyaltyRewardResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['LOYALTY_WRITE'] }],
      summary: 'RedeemLoyaltyReward',
      tags: ['Loyalty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reward_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(RedeemLoyaltyRewardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/merchants',
    describeRoute({
      description:
        "Returns `Merchant` information for a given access token.\n\nIf you don't know a `Merchant` ID, you can use this endpoint to retrieve the merchant ID for an access token.\nYou can specify your personal access token to get your own merchant information or specify an OAuth token\nto get the information for the  merchant that granted you access.\n\nIf you know the merchant ID, you can also use the [RetrieveMerchant](https://developer.squareup.com/reference/square_2021-08-18/merchants-api/retrieve-merchant)\nendpoint to get the merchant information.",
      operationId: 'ListMerchants',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMerchantsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['MERCHANT_PROFILE_READ'] }],
      summary: 'ListMerchants',
      tags: ['Merchants'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve a `Merchant` object for the given `merchant_id`.',
      operationId: 'RetrieveMerchant',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveMerchantResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['MERCHANT_PROFILE_READ'] }],
      summary: 'RetrieveMerchant',
      tags: ['Merchants'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ merchant_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders',
    describeRoute({
      description:
        'Creates a new [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) that can include information about products for\npurchase and settings to apply to the purchase.\n\nTo pay for a created order, see \n[Pay for Orders](https://developer.squareup.com/docs/orders-api/pay-for-orders).\n\nYou can modify open orders using the [UpdateOrder](https://developer.squareup.com/reference/square_2021-08-18/orders-api/update-order) endpoint.',
      operationId: 'CreateOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateOrderResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_WRITE'] }],
      summary: 'CreateOrder',
      tags: ['Orders'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/batch-retrieve',
    describeRoute({
      description:
        'Retrieves a set of [orders](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by their IDs.\n\nIf a given order ID does not exist, the ID is ignored instead of generating an error.',
      operationId: 'BatchRetrieveOrders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchRetrieveOrdersResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_READ'] }],
      summary: 'BatchRetrieveOrders',
      tags: ['Orders'],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchRetrieveOrdersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/calculate',
    describeRoute({
      description: 'Enables applications to preview order pricing without creating an order.',
      operationId: 'CalculateOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CalculateOrderResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: [] }],
      summary: 'CalculateOrder',
      tags: ['Orders'],
    }),
    validator('json', Schema.toStandardSchemaV1(CalculateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/search',
    describeRoute({
      description:
        'Search all orders for one or more locations. Orders include all sales,\nreturns, and exchanges regardless of how or when they entered the Square\necosystem (such as Point of Sale, Invoices, and Connect APIs).\n\n`SearchOrders` requests need to specify which locations to search and define a\n[SearchOrdersQuery](https://developer.squareup.com/reference/square_2021-08-18/objects/SearchOrdersQuery) object that controls\nhow to sort or filter the results. Your `SearchOrdersQuery` can:\n\n  Set filter criteria.\n  Set the sort order.\n  Determine whether to return results as complete `Order` objects or as\n[OrderEntry](https://developer.squareup.com/reference/square_2021-08-18/objects/OrderEntry) objects.\n\nNote that details for orders processed with Square Point of Sale while in\noffline mode might not be transmitted to Square for up to 72 hours. Offline\norders have a `created_at` value that reflects the time the order was created,\nnot the time it was subsequently transmitted to Square.',
      operationId: 'SearchOrders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchOrdersResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_READ'] }],
      summary: 'SearchOrders',
      tags: ['Orders'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchOrdersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders/:order_id',
    describeRoute({
      description:
        'Retrieves an [Order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveOrderResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_READ'] }],
      summary: 'RetrieveOrder',
      tags: ['Orders'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/orders/:order_id',
    describeRoute({
      description:
        'Updates an open [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by adding, replacing, or deleting\nfields. Orders with a `COMPLETED` or `CANCELED` state cannot be updated.\n\nAn `UpdateOrder` request requires the following:\n\n- The `order_id` in the endpoint path, identifying the order to update.\n- The latest `version` of the order to update.\n- The [sparse order](https://developer.squareup.com/docs/orders-api/manage-orders#sparse-order-objects)\ncontaining only the fields to update and the version to which the update is\nbeing applied.\n- If deleting fields, the [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders#on-dot-notation)\nidentifying the fields to clear.\n\nTo pay for an order, see \n[Pay for Orders](https://developer.squareup.com/docs/orders-api/pay-for-orders).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateOrderResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_WRITE'] }],
      summary: 'UpdateOrder',
      tags: ['Orders'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders/:order_id/pay',
    describeRoute({
      description:
        'Pay for an [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) using one or more approved [payments](https://developer.squareup.com/reference/square_2021-08-18/objects/Payment)\nor settle an order with a total of `0`.\n\nThe total of the `payment_ids` listed in the request must be equal to the order\ntotal. Orders with a total amount of `0` can be marked as paid by specifying an empty\narray of `payment_ids` in the request.\n\nTo be used with `PayOrder`, a payment must:\n\n- Reference the order by specifying the `order_id` when [creating the payment](https://developer.squareup.com/reference/square_2021-08-18/payments-api/create-payment).\nAny approved payments that reference the same `order_id` not specified in the\n`payment_ids` is canceled.\n- Be approved with [delayed capture](https://developer.squareup.com/docs/payments-api/take-payments#delayed-capture).\nUsing a delayed capture payment with `PayOrder` completes the approved payment.',
      operationId: 'PayOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayOrderResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE', 'ORDERS_WRITE'] }],
      summary: 'PayOrder',
      tags: ['Orders'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PayOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    describeRoute({
      description:
        'Retrieves a list of payments taken by the account making the request.\n\nResults are eventually consistent, and new payments or changes to payments might take several\nseconds to appear.\n\nThe maximum results per page is 100.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListPaymentsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'ListPayments',
      tags: ['Payments'],
    }),
    validator(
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
    describeRoute({
      description:
        'Creates a payment using the provided source. You can use this endpoint \nto charge a card (credit/debit card or    \nSquare gift card) or record a payment that the seller received outside of Square \n(cash payment from a buyer or a payment that an external entity \nprocessed on behalf of the seller).\n\nThe endpoint creates a \n`Payment` object and returns it in the response.',
      operationId: 'CreatePayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatePaymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CreatePayment',
      tags: ['Payments'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/cancel',
    describeRoute({
      description:
        'Cancels (voids) a payment identified by the idempotency key that is specified in the\nrequest.\n\nUse this method when the status of a `CreatePayment` request is unknown (for example, after you send a\n`CreatePayment` request, a network error occurs and you do not get a response). In this case, you can\ndirect Square to cancel the payment using this endpoint. In the request, you provide the same\nidempotency key that you provided in your `CreatePayment` request that you want to cancel. After\ncanceling the payment, you can submit your `CreatePayment` request again.\n\nNote that if no payment with the specified idempotency key is found, no action is taken and the endpoint\nreturns successfully.',
      operationId: 'CancelPaymentByIdempotencyKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CancelPaymentByIdempotencyKeyResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CancelPaymentByIdempotencyKey',
      tags: ['Payments'],
    }),
    validator('json', Schema.toStandardSchemaV1(CancelPaymentByIdempotencyKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:payment_id',
    describeRoute({
      description: 'Retrieves details for a specific payment.',
      operationId: 'GetPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPaymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'GetPayment',
      tags: ['Payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/payments/:payment_id',
    describeRoute({
      description:
        'Updates a payment with the APPROVED status.\nYou can update the `amount_money` and `tip_money` using this endpoint.',
      operationId: 'UpdatePayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdatePaymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'UpdatePayment',
      tags: ['Payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdatePaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/cancel',
    describeRoute({
      description:
        'Cancels (voids) a payment. You can use this endpoint to cancel a payment with \nthe APPROVED `status`.',
      operationId: 'CancelPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelPaymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CancelPayment',
      tags: ['Payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:payment_id/complete',
    describeRoute({
      description:
        'Completes (captures) a payment.\nBy default, payments are set to complete immediately after they are created.\n\nYou can use this endpoint to complete a payment with the APPROVED `status`.',
      operationId: 'CompletePayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompletePaymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CompletePayment',
      tags: ['Payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    describeRoute({
      description:
        'Retrieves a list of refunds for the account making the request.\n\nResults are eventually consistent, and new refunds or changes to refunds might take several\nseconds to appear.\n\nThe maximum results per page is 100.',
      operationId: 'ListPaymentRefunds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListPaymentRefundsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'ListPaymentRefunds',
      tags: ['Refunds'],
    }),
    validator(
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
    describeRoute({
      description:
        'Refunds a payment. You can refund the entire payment amount or a\nportion of it. You can use this endpoint to refund a card payment or record a \nrefund of a cash or external payment. For more information, see\n[Refund Payment](https://developer.squareup.com/docs/payments-api/refund-payments).',
      operationId: 'RefundPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefundPaymentResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'RefundPayment',
      tags: ['Refunds'],
    }),
    validator('json', Schema.toStandardSchemaV1(RefundPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds/:refund_id',
    describeRoute({
      description: 'Retrieves a specific refund using the `refund_id`.',
      operationId: 'GetPaymentRefund',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPaymentRefundResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'GetPaymentRefund',
      tags: ['Refunds'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ refund_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sites',
    describeRoute({
      description:
        'Lists the Square Online sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      operationId: 'ListSites',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSitesResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ONLINE_STORE_SITE_READ'] }],
      summary: 'ListSites',
      tags: ['Sites'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sites/:site_id/snippet',
    describeRoute({
      description:
        'Retrieves your snippet from a Square Online site. A site can contain snippets from multiple snippet applications, but you can retrieve only the snippet that was added by your application.\n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      operationId: 'RetrieveSnippet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveSnippetResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ONLINE_STORE_SNIPPETS_READ'] }],
      summary: 'RetrieveSnippet',
      tags: ['Snippets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sites/:site_id/snippet',
    describeRoute({
      description:
        'Adds a snippet to a Square Online site or updates the existing snippet on the site. \nThe snippet code is appended to the end of the `head` element on every page of the site, except checkout pages. A snippet application can add one snippet to a given site. \n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      operationId: 'UpsertSnippet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpsertSnippetResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ONLINE_STORE_SNIPPETS_WRITE'] }],
      summary: 'UpsertSnippet',
      tags: ['Snippets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpsertSnippetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sites/:site_id/snippet',
    describeRoute({
      description:
        'Removes your snippet from a Square Online site.\n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      operationId: 'DeleteSnippet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteSnippetResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ONLINE_STORE_SNIPPETS_WRITE'] }],
      summary: 'DeleteSnippet',
      tags: ['Snippets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions',
    describeRoute({
      description:
        "Creates a subscription for a customer to a subscription plan.\n\nIf you provide a card on file in the request, Square charges the card for\nthe subscription. Otherwise, Square bills an invoice to the customer's email\naddress. The subscription starts immediately, unless the request includes\nthe optional `start_date`. Each individual subscription is associated with a particular location.",
      operationId: 'CreateSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateSubscriptionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [
        {
          oauth2: [
            'CUSTOMERS_READ',
            'PAYMENTS_WRITE',
            'SUBSCRIPTIONS_WRITE',
            'ITEMS_READ',
            'ORDERS_WRITE',
            'INVOICES_WRITE',
          ],
        },
      ],
      summary: 'CreateSubscription',
      tags: ['Subscriptions'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/search',
    describeRoute({
      description:
        'Searches for subscriptions.\nResults are ordered chronologically by subscription creation date. If\nthe request specifies more than one location ID,\nthe endpoint orders the result\nby location ID, and then by creation date within each location. If no locations are given\nin the query, all locations are searched.\n\nYou can also optionally specify `customer_ids` to search by customer.\nIf left unset, all customers\nassociated with the specified locations are returned.\nIf the request specifies customer IDs, the endpoint orders results\nfirst by location, within location by customer ID, and within\ncustomer by subscription creation date.\n\nFor more information, see\n[Retrieve subscriptions](https://developer.squareup.com/docs/subscriptions-api/overview#retrieve-subscriptions).',
      operationId: 'SearchSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchSubscriptionsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['SUBSCRIPTIONS_READ'] }],
      summary: 'SearchSubscriptions',
      tags: ['Subscriptions'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchSubscriptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id',
    describeRoute({
      description: 'Retrieves a subscription.',
      operationId: 'RetrieveSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveSubscriptionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['SUBSCRIPTIONS_READ'] }],
      summary: 'RetrieveSubscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/subscriptions/:subscription_id',
    describeRoute({
      description:
        'Updates a subscription. You can set, modify, and clear the\n`subscription` field values.',
      operationId: 'UpdateSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSubscriptionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [
        {
          oauth2: [
            'CUSTOMERS_READ',
            'PAYMENTS_WRITE',
            'SUBSCRIPTIONS_WRITE',
            'ITEMS_READ',
            'ORDERS_WRITE',
            'INVOICES_WRITE',
          ],
        },
      ],
      summary: 'UpdateSubscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/subscriptions/:subscription_id/cancel',
    describeRoute({
      description:
        'Sets the `canceled_date` field to the end of the active billing period.\nAfter this date, the status changes from ACTIVE to CANCELED.',
      operationId: 'CancelSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelSubscriptionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['SUBSCRIPTIONS_WRITE'] }],
      summary: 'CancelSubscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions/:subscription_id/events',
    describeRoute({
      description:
        'Lists all events for a specific subscription.\nIn the current implementation, only `START_SUBSCRIPTION` and `STOP_SUBSCRIPTION` (when the subscription was canceled) events are returned.',
      operationId: 'ListSubscriptionEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSubscriptionEventsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['SUBSCRIPTIONS_READ'] }],
      summary: 'ListSubscriptionEvents',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    validator(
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
    describeRoute({
      description: 'Resumes a deactivated subscription.',
      operationId: 'ResumeSubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResumeSubscriptionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [
        {
          oauth2: [
            'CUSTOMERS_READ',
            'PAYMENTS_WRITE',
            'SUBSCRIPTIONS_WRITE',
            'ITEMS_READ',
            'ORDERS_WRITE',
            'INVOICES_WRITE',
          ],
        },
      ],
      summary: 'ResumeSubscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members',
    describeRoute({
      description:
        'Creates a single `TeamMember` object. The `TeamMember` object is returned on successful creates.\nYou must provide the following values in your request to this endpoint:\n- `given_name`\n- `family_name`\n\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#createteammember).',
      operationId: 'CreateTeamMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateTeamMemberResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'CreateTeamMember',
      tags: ['Team'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateTeamMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members/bulk-create',
    describeRoute({
      description:
        'Creates multiple `TeamMember` objects. The created `TeamMember` objects are returned on successful creates.\nThis process is non-transactional and processes as much of the request as possible. If one of the creates in\nthe request cannot be successfully processed, the request is not marked as failed, but the body of the response\ncontains explicit error information for the failed create.\n\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#bulk-create-team-members).',
      operationId: 'BulkCreateTeamMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkCreateTeamMembersResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'BulkCreateTeamMembers',
      tags: ['Team'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkCreateTeamMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members/bulk-update',
    describeRoute({
      description:
        'Updates multiple `TeamMember` objects. The updated `TeamMember` objects are returned on successful updates.\nThis process is non-transactional and processes as much of the request as possible. If one of the updates in\nthe request cannot be successfully processed, the request is not marked as failed, but the body of the response\ncontains explicit error information for the failed update.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#bulk-update-team-members).',
      operationId: 'BulkUpdateTeamMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkUpdateTeamMembersResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'BulkUpdateTeamMembers',
      tags: ['Team'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkUpdateTeamMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/team-members/search',
    describeRoute({
      description:
        'Returns a paginated list of `TeamMember` objects for a business.\nThe list can be filtered by the following:\n- location IDs\n- `status`',
      operationId: 'SearchTeamMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchTeamMembersResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'SearchTeamMembers',
      tags: ['Team'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchTeamMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/team-members/:team_member_id',
    describeRoute({
      description:
        'Retrieves a `TeamMember` object for the given `TeamMember.id`.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#retrieve-a-team-member).',
      operationId: 'RetrieveTeamMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveTeamMemberResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'RetrieveTeamMember',
      tags: ['Team'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id',
    describeRoute({
      description:
        'Updates a single `TeamMember` object. The `TeamMember` object is returned on successful updates.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#update-a-team-member).',
      operationId: 'UpdateTeamMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateTeamMemberResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'UpdateTeamMember',
      tags: ['Team'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateTeamMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/team-members/:team_member_id/wage-setting',
    describeRoute({
      description:
        'Retrieves a `WageSetting` object for a team member specified\nby `TeamMember.id`.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#retrievewagesetting).',
      operationId: 'RetrieveWageSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveWageSettingResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'RetrieveWageSetting',
      tags: ['Team'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/team-members/:team_member_id/wage-setting',
    describeRoute({
      description:
        'Creates or updates a `WageSetting` object. The object is created if a\n`WageSetting` with the specified `team_member_id` does not exist. Otherwise,\nit fully replaces the `WageSetting` object for the team member.\nThe `WageSetting` is returned on a successful update.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#create-or-update-a-wage-setting).',
      operationId: 'UpdateWageSetting',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateWageSettingResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'UpdateWageSetting',
      tags: ['Team'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWageSettingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts',
    describeRoute({
      description:
        'Creates a Terminal checkout request and sends it to the specified device to take a payment\nfor the requested amount.',
      operationId: 'CreateTerminalCheckout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateTerminalCheckoutResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CreateTerminalCheckout',
      tags: ['Terminal'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateTerminalCheckoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/search',
    describeRoute({
      description:
        'Retrieves a filtered list of Terminal checkout requests created by the account making the request.',
      operationId: 'SearchTerminalCheckouts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchTerminalCheckoutsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'SearchTerminalCheckouts',
      tags: ['Terminal'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchTerminalCheckoutsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/checkouts/:checkout_id',
    describeRoute({
      description: 'Retrieves a Terminal checkout request by `checkout_id`.',
      operationId: 'GetTerminalCheckout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTerminalCheckoutResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'GetTerminalCheckout',
      tags: ['Terminal'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ checkout_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/checkouts/:checkout_id/cancel',
    describeRoute({
      description: 'Cancels a Terminal checkout request if the status of the request permits it.',
      operationId: 'CancelTerminalCheckout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelTerminalCheckoutResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CancelTerminalCheckout',
      tags: ['Terminal'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ checkout_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds',
    describeRoute({
      description: 'Creates a request to refund an Interac payment completed on a Square Terminal.',
      operationId: 'CreateTerminalRefund',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateTerminalRefundResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CreateTerminalRefund',
      tags: ['Terminal'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateTerminalRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds/search',
    describeRoute({
      description:
        'Retrieves a filtered list of Interac Terminal refund requests created by the seller making the request.',
      operationId: 'SearchTerminalRefunds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchTerminalRefundsResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'SearchTerminalRefunds',
      tags: ['Terminal'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchTerminalRefundsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/refunds/:terminal_refund_id',
    describeRoute({
      description: 'Retrieves an Interac Terminal refund object by ID.',
      operationId: 'GetTerminalRefund',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetTerminalRefundResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'GetTerminalRefund',
      tags: ['Terminal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terminal_refund_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/refunds/:terminal_refund_id/cancel',
    describeRoute({
      description:
        'Cancels an Interac Terminal refund request by refund request ID if the status of the request permits it.',
      operationId: 'CancelTerminalRefund',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelTerminalRefundResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CancelTerminalRefund',
      tags: ['Terminal'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terminal_refund_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
