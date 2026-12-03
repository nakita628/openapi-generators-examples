import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountLinkSchema,
  AccountSchema,
  ApplePayDomainSchema,
  ApplicationFeeSchema,
  AppsSecretSchema,
  BalanceSchema,
  BalanceTransactionSchema,
  BankAccountSchema,
  BillingPortalConfigurationSchema,
  BillingPortalSessionSchema,
  CapabilitySchema,
  CardSchema,
  CashBalanceSchema,
  ChargeSchema,
  CheckoutSessionSchema,
  CountrySpecSchema,
  CouponSchema,
  CreditNoteLineItemSchema,
  CreditNoteSchema,
  CustomerBalanceTransactionSchema,
  CustomerCashBalanceTransactionSchema,
  CustomerSchema,
  DeletedAccountSchema,
  DeletedApplePayDomainSchema,
  DeletedCouponSchema,
  DeletedCustomerSchema,
  DeletedDiscountSchema,
  DeletedExternalAccountSchema,
  DeletedInvoiceSchema,
  DeletedInvoiceitemSchema,
  DeletedPaymentSourceSchema,
  DeletedPersonSchema,
  DeletedPlanSchema,
  DeletedProductSchema,
  DeletedRadarValueListItemSchema,
  DeletedRadarValueListSchema,
  DeletedSubscriptionItemSchema,
  DeletedTaxIdSchema,
  DeletedTerminalConfigurationSchema,
  DeletedTerminalLocationSchema,
  DeletedTerminalReaderSchema,
  DeletedTestHelpersTestClockSchema,
  DeletedWebhookEndpointSchema,
  DiscountSchema,
  DisputeSchema,
  EphemeralKeySchema,
  EventSchema,
  ExchangeRateSchema,
  ExternalAccountSchema,
  FeeRefundSchema,
  FileLinkSchema,
  FileSchema,
  FinancialConnectionsAccountOwnerSchema,
  FinancialConnectionsAccountSchema,
  FinancialConnectionsSessionSchema,
  FundingInstructionsSchema,
  IdentityVerificationReportSchema,
  IdentityVerificationSessionSchema,
  InvoiceSchema,
  InvoiceitemSchema,
  IssuingAuthorizationSchema,
  IssuingCardSchema,
  IssuingCardholderSchema,
  IssuingDisputeSchema,
  IssuingSettlementSchema,
  IssuingTransactionSchema,
  ItemSchema,
  LineItemSchema,
  LoginLinkSchema,
  MandateSchema,
  PaymentIntentSchema,
  PaymentLinkSchema,
  PaymentMethodSchema,
  PaymentSourceSchema,
  PayoutSchema,
  PersonSchema,
  PlanSchema,
  PriceSchema,
  ProductSchema,
  PromotionCodeSchema,
  QuoteSchema,
  RadarEarlyFraudWarningSchema,
  RadarValueListItemSchema,
  RadarValueListSchema,
  RefundSchema,
  ReportingReportRunSchema,
  ReportingReportTypeSchema,
  ReviewSchema,
  ScheduledQueryRunSchema,
  SetupAttemptSchema,
  SetupIntentSchema,
  ShippingRateSchema,
  SourceMandateNotificationSchema,
  SourceSchema,
  SourceTransactionSchema,
  SubscriptionItemSchema,
  SubscriptionScheduleSchema,
  SubscriptionSchema,
  TaxCodeSchema,
  TaxIdSchema,
  TaxRateSchema,
  TerminalConfigurationSchema,
  TerminalConnectionTokenSchema,
  TerminalLocationSchema,
  TerminalReaderSchema,
  TestHelpersTestClockSchema,
  TokenSchema,
  TopupSchema,
  TransferReversalSchema,
  TransferSchema,
  TreasuryCreditReversalSchema,
  TreasuryDebitReversalSchema,
  TreasuryFinancialAccountFeaturesSchema,
  TreasuryFinancialAccountSchema,
  TreasuryInboundTransferSchema,
  TreasuryOutboundPaymentSchema,
  TreasuryOutboundTransferSchema,
  TreasuryReceivedCreditSchema,
  TreasuryReceivedDebitSchema,
  TreasuryTransactionEntrySchema,
  TreasuryTransactionSchema,
  UsageRecordSchema,
  UsageRecordSummarySchema,
  WebhookEndpointSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Account: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountLinks: t.procedure.output(AccountLinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Accounts: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(AccountSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/accounts/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure.output(AccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountsAccount: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccount: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccount: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountBankAccounts: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountBankAccountsId: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: 'string',
      }),
    )
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountBankAccountsId: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: 'string',
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountBankAccountsId: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: 'string',
      }),
    )
    .output(DeletedExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountCapabilities: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(
      type({
        data: type(CapabilitySchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountCapabilitiesCapability: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        capability: 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(CapabilitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountCapabilitiesCapability: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        capability: 'string',
      }),
    )
    .output(CapabilitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountExternalAccounts: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(type(BankAccountSchema).or(CardSchema))
          .array()
          .describe(
            'The list contains all external accounts that have been attached to the Stripe account. These may be bank accounts or cards.',
          ),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountExternalAccounts: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountExternalAccountsId: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: 'string',
      }),
    )
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountExternalAccountsId: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: 'string',
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountExternalAccountsId: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: 'string',
      }),
    )
    .output(DeletedExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountLoginLinks: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(LoginLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountPeople: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'relationship?': type({
          'director?': 'boolean',
          'executive?': 'boolean',
          'owner?': 'boolean',
          'representative?': 'boolean',
        }),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PersonSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountPeople: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountPeoplePerson: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        person: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountPeoplePerson: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        person: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountPeoplePerson: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        person: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountPersons: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'relationship?': type({
          'director?': 'boolean',
          'executive?': 'boolean',
          'owner?': 'boolean',
          'representative?': 'boolean',
        }),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PersonSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountPersons: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountPersonsPerson: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        person: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountPersonsPerson: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        person: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountPersonsPerson: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        person: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountReject: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplePayDomains: t.procedure
    .input(
      type({
        'domain_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ApplePayDomainSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/apple_pay\/domains/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplePayDomains: t.procedure.output(ApplePayDomainSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApplePayDomainsDomain: t.procedure
    .input(
      type({
        domain: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(ApplePayDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApplePayDomainsDomain: t.procedure
    .input(
      type({
        domain: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedApplePayDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplicationFees: t.procedure
    .input(
      type({
        'charge?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ApplicationFeeSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/application_fees/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplicationFeesFeeRefundsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        fee: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FeeRefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationFeesFeeRefundsId: t.procedure
    .input(
      type({
        fee: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FeeRefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplicationFeesId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ApplicationFeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationFeesIdRefund: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ApplicationFeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplicationFeesIdRefunds: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(FeeRefundSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationFeesIdRefunds: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FeeRefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsSecrets: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        scope: type({
          type: "'account' | 'user'",
          'user?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(AppsSecretSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/apps\/secrets/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppsSecrets: t.procedure.output(AppsSecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AppsSecretsDelete: t.procedure.output(AppsSecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AppsSecretsFind: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        scope: type({
          type: "'account' | 'user'",
          'user?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
      }),
    )
    .output(AppsSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Balance: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(BalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BalanceHistory: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'currency?': 'string',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'payout?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'source?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'type?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(BalanceTransactionSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/balance_transactions/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BalanceHistoryId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(BalanceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BalanceTransactions: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'currency?': 'string',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'payout?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'source?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'type?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(BalanceTransactionSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/balance_transactions/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BalanceTransactionsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(BalanceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingPortalConfigurations: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'is_default?': 'boolean',
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(BillingPortalConfigurationSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/billing_portal\/configurations/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPortalConfigurations: t.procedure
    .output(BillingPortalConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingPortalConfigurationsConfiguration: t.procedure
    .input(
      type({
        configuration: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(BillingPortalConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPortalConfigurationsConfiguration: t.procedure
    .input(
      type({
        configuration: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(BillingPortalConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPortalSessions: t.procedure.output(BillingPortalSessionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Charges: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'payment_intent?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': 'string',
        'transfer_group?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ChargeSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/charges/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Charges: t.procedure.output(ChargeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ChargesSearch: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'page?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ChargeSchema).array(),
        has_more: 'boolean',
        'next_page?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).or('null'),
        object: type("'search_result'").describe(
          "String representing the object's type. Objects of the same type share the same value.",
        ),
        'total_count?': type('number.integer').describe(
          'The total number of objects that match the query, only accurate up to 10,000.',
        ),
        url: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargesCharge: t.procedure
    .input(
      type({
        charge: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesCharge: t.procedure
    .input(
      type({
        charge: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeCapture: t.procedure
    .input(
      type({
        charge: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargesChargeDispute: t.procedure
    .input(
      type({
        charge: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeDispute: t.procedure
    .input(
      type({
        charge: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeDisputeClose: t.procedure
    .input(
      type({
        charge: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeRefund: t.procedure
    .input(
      type({
        charge: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargesChargeRefunds: t.procedure
    .input(
      type({
        charge: 'string',
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(RefundSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeRefunds: t.procedure
    .input(
      type({
        charge: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargesChargeRefundsRefund: t.procedure
    .input(
      type({
        charge: 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        refund: 'string',
      }),
    )
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeRefundsRefund: t.procedure
    .input(type({ charge: 'string', refund: 'string' }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CheckoutSessions: t.procedure
    .input(
      type({
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'customer_details?': type({ email: 'string' }),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'payment_intent?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'payment_link?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'subscription?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CheckoutSessionSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CheckoutSessions: t.procedure.output(CheckoutSessionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CheckoutSessionsSession: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 66 || ctx.mustBe('at most 66 characters'),
        ),
      }),
    )
    .output(CheckoutSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CheckoutSessionsSessionExpire: t.procedure
    .input(
      type({
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CheckoutSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CheckoutSessionsSessionLineItems: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ItemSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountrySpecs: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CountrySpecSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/country_specs/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountrySpecsCountry: t.procedure
    .input(
      type({
        country: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(CountrySpecSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Coupons: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CouponSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/coupons/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Coupons: t.procedure.output(CouponSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CouponsCoupon: t.procedure
    .input(
      type({
        coupon: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(CouponSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsCoupon: t.procedure
    .input(
      type({
        coupon: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CouponsCoupon: t.procedure
    .input(
      type({
        coupon: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedCouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditNotes: t.procedure
    .input(
      type({
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'invoice?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CreditNoteSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditNotes: t.procedure.output(CreditNoteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CreditNotesPreview: t.procedure
    .input(
      type({
        'amount?': 'number.integer',
        'credit_amount?': 'number.integer',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'lines?': type(
          type({
            'amount?': 'number.integer',
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'invoice_line_item?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'quantity?': 'number.integer',
            'tax_rates?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              ).array(),
            ).or("''"),
            type: "'custom_line_item' | 'invoice_line_item'",
            'unit_amount?': 'number.integer',
            'unit_amount_decimal?': 'string',
          }),
        ).array(),
        'memo?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'metadata?': type({ '[string]': 'string' }),
        'out_of_band_amount?': 'number.integer',
        'reason?': "'duplicate' | 'fraudulent' | 'order_change' | 'product_unsatisfactory'",
        'refund?': 'string',
        'refund_amount?': 'number.integer',
        'shipping_cost?': type({
          'shipping_rate?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
      }),
    )
    .output(CreditNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditNotesPreviewLines: t.procedure
    .input(
      type({
        'amount?': 'number.integer',
        'credit_amount?': 'number.integer',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'limit?': 'number.integer',
        'lines?': type(
          type({
            'amount?': 'number.integer',
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'invoice_line_item?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'quantity?': 'number.integer',
            'tax_rates?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              ).array(),
            ).or("''"),
            type: "'custom_line_item' | 'invoice_line_item'",
            'unit_amount?': 'number.integer',
            'unit_amount_decimal?': 'string',
          }),
        ).array(),
        'memo?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'metadata?': type({ '[string]': 'string' }),
        'out_of_band_amount?': 'number.integer',
        'reason?': "'duplicate' | 'fraudulent' | 'order_change' | 'product_unsatisfactory'",
        'refund?': 'string',
        'refund_amount?': 'number.integer',
        'shipping_cost?': type({
          'shipping_rate?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CreditNoteLineItemSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditNotesCreditNoteLines: t.procedure
    .input(
      type({
        credit_note: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CreditNoteLineItemSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditNotesId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CreditNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditNotesId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CreditNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditNotesIdVoid: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CreditNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Customers: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'email?': type('string').narrow(
          (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'test_clock?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CustomerSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/customers/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Customers: t.procedure.output(CustomerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CustomersSearch: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'page?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CustomerSchema).array(),
        has_more: 'boolean',
        'next_page?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).or('null'),
        object: type("'search_result'").describe(
          "String representing the object's type. Objects of the same type share the same value.",
        ),
        'total_count?': type('number.integer').describe(
          'The total number of objects that match the query, only accurate up to 10,000.',
        ),
        url: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomer: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(type(CustomerSchema).or(DeletedCustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomer: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomer: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerBalanceTransactions: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CustomerBalanceTransactionSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBalanceTransactions: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CustomerBalanceTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerBalanceTransactionsTransaction: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        transaction: 'string',
      }),
    )
    .output(CustomerBalanceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBalanceTransactionsTransaction: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        transaction: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CustomerBalanceTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerBankAccounts: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(BankAccountSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBankAccounts: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerBankAccountsId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(BankAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBankAccountsId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(type(type(CardSchema).or(BankAccountSchema)).or(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerBankAccountsId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: 'string',
      }),
    )
    .output(type(PaymentSourceSchema).or(DeletedPaymentSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBankAccountsIdVerify: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCards: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(CardSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerCards: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCardsId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerCardsId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(type(type(CardSchema).or(BankAccountSchema)).or(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerCardsId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: 'string',
      }),
    )
    .output(type(PaymentSourceSchema).or(DeletedPaymentSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCashBalance: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(CashBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerCashBalance: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CashBalanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCashBalanceTransactions: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(CustomerCashBalanceTransactionSchema)
          .array()
          .describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(
        'Customers with certain payments enabled have a cash balance, representing funds that were paid\nby the customer to a merchant, but have not yet been allocated to a payment. Cash Balance Transactions\nrepresent when funds are moved into or out of this balance. This includes funding by the customer, allocation\nto payments, and refunds to the customer.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCashBalanceTransactionsTransaction: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        transaction: 'string',
      }),
    )
    .output(CustomerCashBalanceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerDiscount: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(DiscountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerDiscount: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedDiscountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerFundingInstructions: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FundingInstructionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerPaymentMethods: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'type?': type.enumerated(
          'acss_debit',
          'affirm',
          'afterpay_clearpay',
          'alipay',
          'au_becs_debit',
          'bacs_debit',
          'bancontact',
          'blik',
          'boleto',
          'card',
          'customer_balance',
          'eps',
          'fpx',
          'giropay',
          'grabpay',
          'ideal',
          'klarna',
          'konbini',
          'link',
          'oxxo',
          'p24',
          'paynow',
          'pix',
          'promptpay',
          'sepa_debit',
          'sofort',
          'us_bank_account',
          'wechat_pay',
        ),
      }),
    )
    .output(
      type({
        data: type(PaymentMethodSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerPaymentMethodsPaymentMethod: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        payment_method: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSources: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'object?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(type(type(BankAccountSchema).or(CardSchema)).or(SourceSchema))
          .array()
          .describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSources: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSourcesId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      }),
    )
    .output(PaymentSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSourcesId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(type(type(CardSchema).or(BankAccountSchema)).or(SourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerSourcesId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: 'string',
      }),
    )
    .output(type(PaymentSourceSchema).or(DeletedPaymentSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSourcesIdVerify: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSubscriptions: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(SubscriptionSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSubscriptions: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSubscriptionsSubscriptionExposedId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSubscriptionsSubscriptionExposedId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerSubscriptionsSubscriptionExposedId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSubscriptionsSubscriptionExposedIdDiscount: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DiscountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerSubscriptionsSubscriptionExposedIdDiscount: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedDiscountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerTaxIds: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TaxIdSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerTaxIds: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TaxIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerTaxIdsId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: 'string',
      }),
    )
    .output(TaxIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerTaxIdsId: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        id: 'string',
      }),
    )
    .output(DeletedTaxIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Disputes: t.procedure
    .input(
      type({
        'charge?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'payment_intent?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(DisputeSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/disputes/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DisputesDispute: t.procedure
    .input(
      type({
        dispute: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DisputesDispute: t.procedure
    .input(
      type({
        dispute: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DisputesDisputeClose: t.procedure
    .input(
      type({
        dispute: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EphemeralKeys: t.procedure.output(EphemeralKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1EphemeralKeysKey: t.procedure
    .input(
      type({
        key: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(EphemeralKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Events: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'delivery_success?': 'boolean',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'type?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'types?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(
      type({
        data: type(EventSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/events/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExchangeRates: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ExchangeRateSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/exchange_rates/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExchangeRatesRateId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        rate_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ExchangeRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FileLinks: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'expired?': 'boolean',
        'file?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'limit?': 'number.integer',
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(FileLinkSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/file_links/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FileLinks: t.procedure.output(FileLinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1FileLinksLink: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        link: 'string',
      }),
    )
    .output(FileLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FileLinksLink: t.procedure
    .input(type({ link: 'string' }))
    .output(FileLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Files: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'purpose?':
          "'account_requirement' | 'additional_verification' | 'business_icon' | 'business_logo' | 'customer_signature' | 'dispute_evidence' | 'document_provider_identity_document' | 'finance_report_run' | 'identity_document' | 'identity_document_downloadable' | 'pci_document' | 'selfie' | 'sigma_scheduled_query' | 'tax_document_user_upload' | 'terminal_reader_splashscreen'",
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(FileSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/files/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Files: t.procedure.output(FileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1FilesFile: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        file: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinancialConnectionsAccounts: t.procedure
    .input(
      type({
        'account_holder?': type({
          'account?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
          'customer?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'session?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(FinancialConnectionsAccountSchema)
          .array()
          .describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/financial_connections\/accounts/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinancialConnectionsAccountsAccount: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(FinancialConnectionsAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinancialConnectionsAccountsAccountDisconnect: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FinancialConnectionsAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinancialConnectionsAccountsAccountOwners: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        ownership: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(FinancialConnectionsAccountOwnerSchema)
          .array()
          .describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinancialConnectionsAccountsAccountRefresh: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FinancialConnectionsAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinancialConnectionsSessions: t.procedure
    .output(FinancialConnectionsSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinancialConnectionsSessionsSession: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FinancialConnectionsSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdentityVerificationReports: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'type?': "'document' | 'id_number'",
        'verification_session?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(IdentityVerificationReportSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/identity\/verification_reports/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdentityVerificationReportsReport: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        report: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IdentityVerificationReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdentityVerificationSessions: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'canceled' | 'processing' | 'requires_input' | 'verified'",
      }),
    )
    .output(
      type({
        data: type(IdentityVerificationSessionSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/identity\/verification_sessions/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdentityVerificationSessions: t.procedure
    .output(IdentityVerificationSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdentityVerificationSessionsSession: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IdentityVerificationSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdentityVerificationSessionsSession: t.procedure
    .input(
      type({
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IdentityVerificationSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdentityVerificationSessionsSessionCancel: t.procedure
    .input(
      type({
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IdentityVerificationSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdentityVerificationSessionsSessionRedact: t.procedure
    .input(
      type({
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IdentityVerificationSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invoiceitems: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'invoice?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'limit?': 'number.integer',
        'pending?': 'boolean',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(InvoiceitemSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/invoiceitems/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoiceitems: t.procedure.output(InvoiceitemSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InvoiceitemsInvoiceitem: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        invoiceitem: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceitemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoiceitemsInvoiceitem: t.procedure
    .input(
      type({
        invoiceitem: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceitemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InvoiceitemsInvoiceitem: t.procedure
    .input(
      type({
        invoiceitem: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedInvoiceitemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invoices: t.procedure
    .input(
      type({
        'collection_method?': "'charge_automatically' | 'send_invoice'",
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'due_date?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'draft' | 'open' | 'paid' | 'uncollectible' | 'void'",
        'subscription?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(InvoiceSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/invoices/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoices: t.procedure.output(InvoiceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InvoicesSearch: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'page?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(InvoiceSchema).array(),
        has_more: 'boolean',
        'next_page?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).or('null'),
        object: type("'search_result'").describe(
          "String representing the object's type. Objects of the same type share the same value.",
        ),
        'total_count?': type('number.integer').describe(
          'The total number of objects that match the query, only accurate up to 10,000.',
        ),
        url: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesUpcoming: t.procedure
    .input(
      type({
        'automatic_tax?': type({ enabled: 'boolean' }),
        'coupon?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'currency?': 'string',
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'customer_details?': type({
          'address?': type(
            type({
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'line1?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'line2?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).or("''"),
          'shipping?': type(
            type({
              address: type({
                'city?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'country?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'line1?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'line2?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'postal_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'state?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              }),
              name: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'phone?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).or("''"),
          'tax?': type({ 'ip_address?': "string | ''" }),
          'tax_exempt?': "'' | 'exempt' | 'none' | 'reverse'",
          'tax_ids?': type(
            type({
              type: type.enumerated(
                'ae_trn',
                'au_abn',
                'au_arn',
                'bg_uic',
                'br_cnpj',
                'br_cpf',
                'ca_bn',
                'ca_gst_hst',
                'ca_pst_bc',
                'ca_pst_mb',
                'ca_pst_sk',
                'ca_qst',
                'ch_vat',
                'cl_tin',
                'eg_tin',
                'es_cif',
                'eu_oss_vat',
                'eu_vat',
                'gb_vat',
                'ge_vat',
                'hk_br',
                'hu_tin',
                'id_npwp',
                'il_vat',
                'in_gst',
                'is_vat',
                'jp_cn',
                'jp_rn',
                'jp_trn',
                'ke_pin',
                'kr_brn',
                'li_uid',
                'mx_rfc',
                'my_frp',
                'my_itn',
                'my_sst',
                'no_vat',
                'nz_gst',
                'ph_tin',
                'ru_inn',
                'ru_kpp',
                'sa_vat',
                'sg_gst',
                'sg_uen',
                'si_tin',
                'th_vat',
                'tr_tin',
                'tw_vat',
                'ua_vat',
                'us_ein',
                'za_vat',
              ),
              value: 'string',
            }),
          ).array(),
        }),
        'discounts?': type(
          type(
            type({
              'coupon?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'discount?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).array(),
        ).or("''"),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'invoice_items?': type(
          type({
            'amount?': 'number.integer',
            'currency?': 'string',
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'discountable?': 'boolean',
            'discounts?': type(
              type(
                type({
                  'coupon?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                  ),
                  'discount?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                  ),
                }),
              ).array(),
            ).or("''"),
            'invoiceitem?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'metadata?': type(type({ '[string]': 'string' })).or("''"),
            'period?': type({ end: 'number.integer', start: 'number.integer' }),
            'price?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'price_data?': type({
              currency: 'string',
              product: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
              'unit_amount?': 'number.integer',
              'unit_amount_decimal?': 'string',
            }),
            'quantity?': 'number.integer',
            'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
            'tax_code?': "string | ''",
            'tax_rates?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              ).array(),
            ).or("''"),
            'unit_amount?': 'number.integer',
            'unit_amount_decimal?': 'string',
          }),
        ).array(),
        'schedule?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'subscription?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'subscription_billing_cycle_anchor?': "'now' | 'unchanged' | number.integer",
        'subscription_cancel_at?': "number.integer | ''",
        'subscription_cancel_at_period_end?': 'boolean',
        'subscription_cancel_now?': 'boolean',
        'subscription_default_tax_rates?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
          ).array(),
        ).or("''"),
        'subscription_items?': type(
          type({
            'billing_thresholds?': type(type({ usage_gte: 'number.integer' })).or("''"),
            'clear_usage?': 'boolean',
            'deleted?': 'boolean',
            'id?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'metadata?': type(type({ '[string]': 'string' })).or("''"),
            'price?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'price_data?': type({
              currency: 'string',
              product: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              recurring: type({
                interval: "'day' | 'month' | 'week' | 'year'",
                'interval_count?': 'number.integer',
              }),
              'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
              'unit_amount?': 'number.integer',
              'unit_amount_decimal?': 'string',
            }),
            'quantity?': 'number.integer',
            'tax_rates?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              ).array(),
            ).or("''"),
          }),
        ).array(),
        'subscription_proration_behavior?': "'always_invoice' | 'create_prorations' | 'none'",
        'subscription_proration_date?': 'number.integer',
        'subscription_resume_at?': "'now'",
        'subscription_start_date?': 'number.integer',
        'subscription_trial_end?': "'now' | number.integer",
        'subscription_trial_from_plan?': 'boolean',
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesUpcomingLines: t.procedure
    .input(
      type({
        'automatic_tax?': type({ enabled: 'boolean' }),
        'coupon?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'currency?': 'string',
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'customer_details?': type({
          'address?': type(
            type({
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'line1?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'line2?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).or("''"),
          'shipping?': type(
            type({
              address: type({
                'city?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'country?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'line1?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'line2?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'postal_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'state?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              }),
              name: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'phone?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).or("''"),
          'tax?': type({ 'ip_address?': "string | ''" }),
          'tax_exempt?': "'' | 'exempt' | 'none' | 'reverse'",
          'tax_ids?': type(
            type({
              type: type.enumerated(
                'ae_trn',
                'au_abn',
                'au_arn',
                'bg_uic',
                'br_cnpj',
                'br_cpf',
                'ca_bn',
                'ca_gst_hst',
                'ca_pst_bc',
                'ca_pst_mb',
                'ca_pst_sk',
                'ca_qst',
                'ch_vat',
                'cl_tin',
                'eg_tin',
                'es_cif',
                'eu_oss_vat',
                'eu_vat',
                'gb_vat',
                'ge_vat',
                'hk_br',
                'hu_tin',
                'id_npwp',
                'il_vat',
                'in_gst',
                'is_vat',
                'jp_cn',
                'jp_rn',
                'jp_trn',
                'ke_pin',
                'kr_brn',
                'li_uid',
                'mx_rfc',
                'my_frp',
                'my_itn',
                'my_sst',
                'no_vat',
                'nz_gst',
                'ph_tin',
                'ru_inn',
                'ru_kpp',
                'sa_vat',
                'sg_gst',
                'sg_uen',
                'si_tin',
                'th_vat',
                'tr_tin',
                'tw_vat',
                'ua_vat',
                'us_ein',
                'za_vat',
              ),
              value: 'string',
            }),
          ).array(),
        }),
        'discounts?': type(
          type(
            type({
              'coupon?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'discount?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).array(),
        ).or("''"),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'invoice_items?': type(
          type({
            'amount?': 'number.integer',
            'currency?': 'string',
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'discountable?': 'boolean',
            'discounts?': type(
              type(
                type({
                  'coupon?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                  ),
                  'discount?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                  ),
                }),
              ).array(),
            ).or("''"),
            'invoiceitem?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'metadata?': type(type({ '[string]': 'string' })).or("''"),
            'period?': type({ end: 'number.integer', start: 'number.integer' }),
            'price?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'price_data?': type({
              currency: 'string',
              product: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
              'unit_amount?': 'number.integer',
              'unit_amount_decimal?': 'string',
            }),
            'quantity?': 'number.integer',
            'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
            'tax_code?': "string | ''",
            'tax_rates?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              ).array(),
            ).or("''"),
            'unit_amount?': 'number.integer',
            'unit_amount_decimal?': 'string',
          }),
        ).array(),
        'limit?': 'number.integer',
        'schedule?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'subscription?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'subscription_billing_cycle_anchor?': "'now' | 'unchanged' | number.integer",
        'subscription_cancel_at?': "number.integer | ''",
        'subscription_cancel_at_period_end?': 'boolean',
        'subscription_cancel_now?': 'boolean',
        'subscription_default_tax_rates?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
          ).array(),
        ).or("''"),
        'subscription_items?': type(
          type({
            'billing_thresholds?': type(type({ usage_gte: 'number.integer' })).or("''"),
            'clear_usage?': 'boolean',
            'deleted?': 'boolean',
            'id?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'metadata?': type(type({ '[string]': 'string' })).or("''"),
            'price?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'price_data?': type({
              currency: 'string',
              product: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              recurring: type({
                interval: "'day' | 'month' | 'week' | 'year'",
                'interval_count?': 'number.integer',
              }),
              'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
              'unit_amount?': 'number.integer',
              'unit_amount_decimal?': 'string',
            }),
            'quantity?': 'number.integer',
            'tax_rates?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              ).array(),
            ).or("''"),
          }),
        ).array(),
        'subscription_proration_behavior?': "'always_invoice' | 'create_prorations' | 'none'",
        'subscription_proration_date?': 'number.integer',
        'subscription_resume_at?': "'now'",
        'subscription_start_date?': 'number.integer',
        'subscription_trial_end?': "'now' | number.integer",
        'subscription_trial_from_plan?': 'boolean',
      }),
    )
    .output(
      type({
        data: type(LineItemSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoice: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoice: t.procedure
    .input(
      type({
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InvoicesInvoice: t.procedure
    .input(
      type({
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceFinalize: t.procedure
    .input(
      type({
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceLines: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(LineItemSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceMarkUncollectible: t.procedure
    .input(
      type({
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoicePay: t.procedure
    .input(
      type({
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceSend: t.procedure
    .input(
      type({
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceVoid: t.procedure
    .input(
      type({
        invoice: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingAuthorizations: t.procedure
    .input(
      type({
        'card?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'cardholder?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'closed' | 'pending' | 'reversed'",
      }),
    )
    .output(
      type({
        data: type(IssuingAuthorizationSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/issuing\/authorizations/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingAuthorizationsAuthorization: t.procedure
    .input(
      type({
        authorization: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(IssuingAuthorizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingAuthorizationsAuthorization: t.procedure
    .input(
      type({
        authorization: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingAuthorizationsAuthorizationApprove: t.procedure
    .input(
      type({
        authorization: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingAuthorizationsAuthorizationDecline: t.procedure
    .input(
      type({
        authorization: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingCardholders: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'email?': 'string',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'phone_number?': 'string',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'active' | 'blocked' | 'inactive'",
        'type?': "'company' | 'individual'",
      }),
    )
    .output(
      type({
        data: type(IssuingCardholderSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/issuing\/cardholders/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingCardholders: t.procedure.output(IssuingCardholderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1IssuingCardholdersCardholder: t.procedure
    .input(
      type({
        cardholder: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(IssuingCardholderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingCardholdersCardholder: t.procedure
    .input(
      type({
        cardholder: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingCardholderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingCards: t.procedure
    .input(
      type({
        'cardholder?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'exp_month?': 'number.integer',
        'exp_year?': 'number.integer',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'last4?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'active' | 'canceled' | 'inactive'",
        'type?': "'physical' | 'virtual'",
      }),
    )
    .output(
      type({
        data: type(IssuingCardSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/issuing\/cards/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingCards: t.procedure.output(IssuingCardSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1IssuingCardsCard: t.procedure
    .input(
      type({
        card: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(IssuingCardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingCardsCard: t.procedure
    .input(
      type({
        card: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingDisputes: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'expired' | 'lost' | 'submitted' | 'unsubmitted' | 'won'",
        'transaction?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(IssuingDisputeSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/issuing\/disputes/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingDisputes: t.procedure.output(IssuingDisputeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1IssuingDisputesDispute: t.procedure
    .input(
      type({
        dispute: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(IssuingDisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingDisputesDispute: t.procedure
    .input(
      type({
        dispute: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingDisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingDisputesDisputeSubmit: t.procedure
    .input(
      type({
        dispute: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingDisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingSettlements: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(IssuingSettlementSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/issuing\/settlements/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingSettlementsSettlement: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        settlement: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingSettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingSettlementsSettlement: t.procedure
    .input(
      type({
        settlement: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingSettlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingTransactions: t.procedure
    .input(
      type({
        'card?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'cardholder?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'type?': "'capture' | 'refund'",
      }),
    )
    .output(
      type({
        data: type(IssuingTransactionSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/issuing\/transactions/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingTransactionsTransaction: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        transaction: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingTransactionsTransaction: t.procedure
    .input(
      type({
        transaction: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LinkAccountSessions: t.procedure.output(FinancialConnectionsSessionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1LinkAccountSessionsSession: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        session: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FinancialConnectionsSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkedAccounts: t.procedure
    .input(
      type({
        'account_holder?': type({
          'account?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
          'customer?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'session?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(FinancialConnectionsAccountSchema)
          .array()
          .describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/financial_connections\/accounts/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkedAccountsAccount: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(FinancialConnectionsAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LinkedAccountsAccountDisconnect: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FinancialConnectionsAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkedAccountsAccountOwners: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        ownership: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(FinancialConnectionsAccountOwnerSchema)
          .array()
          .describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LinkedAccountsAccountRefresh: t.procedure
    .input(
      type({
        account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(FinancialConnectionsAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MandatesMandate: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        mandate: 'string',
      }),
    )
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentIntents: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PaymentIntentSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/payment_intents/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntents: t.procedure.output(PaymentIntentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentIntentsSearch: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'page?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PaymentIntentSchema).array(),
        has_more: 'boolean',
        'next_page?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).or('null'),
        object: type("'search_result'").describe(
          "String representing the object's type. Objects of the same type share the same value.",
        ),
        'total_count?': type('number.integer').describe(
          'The total number of objects that match the query, only accurate up to 10,000.',
        ),
        url: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentIntentsIntent: t.procedure
    .input(
      type({
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntent: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentApplyCustomerBalance: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentCancel: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentCapture: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentConfirm: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentIncrementAuthorization: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentVerifyMicrodeposits: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentLinks: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PaymentLinkSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/payment_links/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentLinks: t.procedure.output(PaymentLinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentLinksPaymentLink: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        payment_link: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentLinksPaymentLink: t.procedure
    .input(
      type({
        payment_link: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentLinksPaymentLinkLineItems: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        payment_link: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ItemSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethods: t.procedure
    .input(
      type({
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'type?': type.enumerated(
          'acss_debit',
          'affirm',
          'afterpay_clearpay',
          'alipay',
          'au_becs_debit',
          'bacs_debit',
          'bancontact',
          'blik',
          'boleto',
          'card',
          'customer_balance',
          'eps',
          'fpx',
          'giropay',
          'grabpay',
          'ideal',
          'klarna',
          'konbini',
          'link',
          'oxxo',
          'p24',
          'paynow',
          'pix',
          'promptpay',
          'sepa_debit',
          'sofort',
          'us_bank_account',
          'wechat_pay',
        ),
      }),
    )
    .output(
      type({
        data: type(PaymentMethodSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/payment_methods/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethods: t.procedure.output(PaymentMethodSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentMethodsPaymentMethod: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        payment_method: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethod: t.procedure
    .input(
      type({
        payment_method: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodAttach: t.procedure
    .input(
      type({
        payment_method: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodDetach: t.procedure
    .input(
      type({
        payment_method: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payouts: t.procedure
    .input(
      type({
        'arrival_date?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'destination?': 'string',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PayoutSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/payouts/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Payouts: t.procedure.output(PayoutSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PayoutsPayout: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        payout: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutsPayout: t.procedure
    .input(
      type({
        payout: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutsPayoutCancel: t.procedure
    .input(
      type({
        payout: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutsPayoutReverse: t.procedure
    .input(
      type({
        payout: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Plans: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'product?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PlanSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/plans/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Plans: t.procedure.output(PlanSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PlansPlan: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        plan: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlansPlan: t.procedure
    .input(
      type({
        plan: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PlansPlan: t.procedure
    .input(
      type({
        plan: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Prices: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'currency?': 'string',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'lookup_keys?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'product?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'recurring?': type({
          'interval?': "'day' | 'month' | 'week' | 'year'",
          'usage_type?': "'licensed' | 'metered'",
        }),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'type?': "'one_time' | 'recurring'",
      }),
    )
    .output(
      type({
        data: type(PriceSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/prices/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Prices: t.procedure.output(PriceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PricesSearch: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'page?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PriceSchema).array(),
        has_more: 'boolean',
        'next_page?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).or('null'),
        object: type("'search_result'").describe(
          "String representing the object's type. Objects of the same type share the same value.",
        ),
        'total_count?': type('number.integer').describe(
          'The total number of objects that match the query, only accurate up to 10,000.',
        ),
        url: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PricesPrice: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        price: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PriceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PricesPrice: t.procedure
    .input(
      type({
        price: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PriceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'ids?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'shippable?': 'boolean',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'url?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ProductSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/products/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Products: t.procedure.output(ProductSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProductsSearch: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'page?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ProductSchema).array(),
        has_more: 'boolean',
        'next_page?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).or('null'),
        object: type("'search_result'").describe(
          "String representing the object's type. Objects of the same type share the same value.",
        ),
        'total_count?': type('number.integer').describe(
          'The total number of objects that match the query, only accurate up to 10,000.',
        ),
        url: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromotionCodes: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'code?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'coupon?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(PromotionCodeSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/promotion_codes/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromotionCodes: t.procedure.output(PromotionCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PromotionCodesPromotionCode: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        promotion_code: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PromotionCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromotionCodesPromotionCode: t.procedure
    .input(
      type({
        promotion_code: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(PromotionCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Quotes: t.procedure
    .input(
      type({
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'accepted' | 'canceled' | 'draft' | 'open'",
        'test_clock?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(QuoteSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/quotes/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Quotes: t.procedure.output(QuoteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1QuotesQuote: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        quote: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(QuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesQuote: t.procedure
    .input(
      type({
        quote: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesQuoteAccept: t.procedure
    .input(
      type({
        quote: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesQuoteCancel: t.procedure
    .input(
      type({
        quote: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuotesQuoteComputedUpfrontLineItems: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        quote: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ItemSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesQuoteFinalize: t.procedure
    .input(
      type({
        quote: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuotesQuoteLineItems: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        quote: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ItemSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuotesQuotePdf: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        quote: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RadarEarlyFraudWarnings: t.procedure
    .input(
      type({
        'charge?': 'string',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'payment_intent?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(RadarEarlyFraudWarningSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/radar\/early_fraud_warnings/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RadarEarlyFraudWarningsEarlyFraudWarning: t.procedure
    .input(
      type({
        early_fraud_warning: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(RadarEarlyFraudWarningSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RadarValueListItems: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'value?': type('string').narrow(
          (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
        ),
        value_list: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(RadarValueListItemSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/radar\/value_list_items/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RadarValueListItems: t.procedure.output(RadarValueListItemSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RadarValueListItemsItem: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        item: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(RadarValueListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RadarValueListItemsItem: t.procedure
    .input(
      type({
        item: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedRadarValueListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RadarValueLists: t.procedure
    .input(
      type({
        'alias?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'contains?': type('string').narrow(
          (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
        ),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(RadarValueListSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/radar\/value_lists/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RadarValueLists: t.procedure.output(RadarValueListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RadarValueListsValueList: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        value_list: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(RadarValueListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RadarValueListsValueList: t.procedure
    .input(
      type({
        value_list: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(RadarValueListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RadarValueListsValueList: t.procedure
    .input(
      type({
        value_list: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedRadarValueListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Refunds: t.procedure
    .input(
      type({
        'charge?': 'string',
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'payment_intent?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(RefundSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/refunds/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Refunds: t.procedure.output(RefundSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RefundsRefund: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        refund: 'string',
      }),
    )
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RefundsRefund: t.procedure
    .input(type({ refund: 'string' }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RefundsRefundCancel: t.procedure
    .input(type({ refund: 'string' }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingReportRuns: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ReportingReportRunSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/reporting\/report_runs/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReportingReportRuns: t.procedure.output(ReportingReportRunSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ReportingReportRunsReportRun: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        report_run: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ReportingReportRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingReportTypes: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(
      type({
        data: type(ReportingReportTypeSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingReportTypesReportType: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        report_type: 'string',
      }),
    )
    .output(ReportingReportTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Reviews: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ReviewSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReviewsReview: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        review: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReviewsReviewApprove: t.procedure
    .input(
      type({
        review: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SetupAttempts: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        setup_intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(SetupAttemptSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/setup_attempts/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SetupIntents: t.procedure
    .input(
      type({
        'attach_to_self?': 'boolean',
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'payment_method?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(SetupIntentSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/setup_intents/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntents: t.procedure.output(SetupIntentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SetupIntentsIntent: t.procedure
    .input(
      type({
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SetupIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntentsIntent: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SetupIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntentsIntentCancel: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SetupIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntentsIntentConfirm: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SetupIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntentsIntentVerifyMicrodeposits: t.procedure
    .input(
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SetupIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShippingRates: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'currency?': 'string',
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ShippingRateSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/shipping_rates/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShippingRates: t.procedure.output(ShippingRateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ShippingRatesShippingRateToken: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        shipping_rate_token: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ShippingRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShippingRatesShippingRateToken: t.procedure
    .input(
      type({
        shipping_rate_token: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ShippingRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigmaScheduledQueryRuns: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(ScheduledQueryRunSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/sigma\/scheduled_query_runs/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigmaScheduledQueryRunsScheduledQueryRun: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        scheduled_query_run: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(ScheduledQueryRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Sources: t.procedure.output(SourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SourcesSource: t.procedure
    .input(
      type({
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        source: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSource: t.procedure
    .input(
      type({
        source: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceMandateNotificationsMandateNotification: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        mandate_notification: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        source: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SourceMandateNotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceSourceTransactions: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        source: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(SourceTransactionSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceSourceTransactionsSourceTransaction: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        source: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        source_transaction: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SourceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSourceVerify: t.procedure
    .input(
      type({
        source: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionItems: t.procedure
    .input(
      type({
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
        subscription: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(SubscriptionItemSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/subscription_items/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionItems: t.procedure.output(SubscriptionItemSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionItemsItem: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        item: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionItemsItem: t.procedure
    .input(
      type({
        item: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionItemsItem: t.procedure
    .input(
      type({
        item: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedSubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionItemsSubscriptionItemUsageRecordSummaries: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        subscription_item: 'string',
      }),
    )
    .output(
      type({
        data: type(UsageRecordSummarySchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionItemsSubscriptionItemUsageRecords: t.procedure
    .input(type({ subscription_item: 'string' }))
    .output(UsageRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionSchedules: t.procedure
    .input(
      type({
        'canceled_at?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'completed_at?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'released_at?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'scheduled?': 'boolean',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(SubscriptionScheduleSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/subscription_schedules/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionSchedules: t.procedure.output(SubscriptionScheduleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionSchedulesSchedule: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        schedule: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionSchedulesSchedule: t.procedure
    .input(
      type({
        schedule: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionSchedulesScheduleCancel: t.procedure
    .input(
      type({
        schedule: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionSchedulesScheduleRelease: t.procedure
    .input(
      type({
        schedule: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Subscriptions: t.procedure
    .input(
      type({
        'collection_method?': "'charge_automatically' | 'send_invoice'",
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'current_period_end?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'current_period_start?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'price?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?':
          "'active' | 'all' | 'canceled' | 'ended' | 'incomplete' | 'incomplete_expired' | 'past_due' | 'paused' | 'trialing' | 'unpaid'",
        'test_clock?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(SubscriptionSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/subscriptions/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Subscriptions: t.procedure.output(SubscriptionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionsSearch: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'page?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        query: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(SubscriptionSchema).array(),
        has_more: 'boolean',
        'next_page?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).or('null'),
        object: type("'search_result'").describe(
          "String representing the object's type. Objects of the same type share the same value.",
        ),
        'total_count?': type('number.integer').describe(
          'The total number of objects that match the query, only accurate up to 10,000.',
        ),
        url: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionExposedId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsSubscriptionExposedId: t.procedure
    .input(
      type({
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubscriptionExposedId: t.procedure
    .input(
      type({
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubscriptionExposedIdDiscount: t.procedure
    .input(
      type({
        subscription_exposed_id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedDiscountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsSubscriptionResume: t.procedure
    .input(
      type({
        subscription: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxCodes: t.procedure
    .input(
      type({
        'ending_before?': 'string',
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': 'string',
      }),
    )
    .output(
      type({
        data: type(TaxCodeSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxCodesId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TaxCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRates: t.procedure
    .input(
      type({
        'active?': 'boolean',
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'inclusive?': 'boolean',
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TaxRateSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/tax_rates/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRates: t.procedure.output(TaxRateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TaxRatesTaxRate: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        tax_rate: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TaxRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRatesTaxRate: t.procedure
    .input(
      type({
        tax_rate: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TaxRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TerminalConfigurations: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'is_account_default?': 'boolean',
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TerminalConfigurationSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/terminal\/configurations/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalConfigurations: t.procedure.output(TerminalConfigurationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TerminalConfigurationsConfiguration: t.procedure
    .input(
      type({
        configuration: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(type(TerminalConfigurationSchema).or(DeletedTerminalConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalConfigurationsConfiguration: t.procedure
    .input(
      type({
        configuration: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(type(TerminalConfigurationSchema).or(DeletedTerminalConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TerminalConfigurationsConfiguration: t.procedure
    .input(
      type({
        configuration: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedTerminalConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalConnectionTokens: t.procedure.output(TerminalConnectionTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TerminalLocations: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TerminalLocationSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/terminal\/locations/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalLocations: t.procedure.output(TerminalLocationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TerminalLocationsLocation: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        location: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(type(TerminalLocationSchema).or(DeletedTerminalLocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalLocationsLocation: t.procedure
    .input(
      type({
        location: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(type(TerminalLocationSchema).or(DeletedTerminalLocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TerminalLocationsLocation: t.procedure
    .input(
      type({
        location: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedTerminalLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TerminalReaders: t.procedure
    .input(
      type({
        'device_type?':
          "'bbpos_chipper2x' | 'bbpos_wisepad3' | 'bbpos_wisepos_e' | 'simulated_wisepos_e' | 'stripe_m2' | 'verifone_P400'",
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'location?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'offline' | 'online'",
      }),
    )
    .output(
      type({
        data: type(TerminalReaderSchema).array().describe('A list of readers'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReaders: t.procedure.output(TerminalReaderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TerminalReadersReader: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(type(TerminalReaderSchema).or(DeletedTerminalReaderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReader: t.procedure
    .input(
      type({
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(type(TerminalReaderSchema).or(DeletedTerminalReaderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TerminalReadersReader: t.procedure
    .input(
      type({
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedTerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderCancelAction: t.procedure
    .input(
      type({
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderProcessPaymentIntent: t.procedure
    .input(
      type({
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderProcessSetupIntent: t.procedure
    .input(
      type({
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderRefundPayment: t.procedure
    .input(
      type({
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderSetReaderDisplay: t.procedure
    .input(
      type({
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersCustomersCustomerFundCashBalance: t.procedure
    .input(
      type({
        customer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(CustomerCashBalanceTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersIssuingCardsCardShippingDeliver: t.procedure
    .input(
      type({
        card: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersIssuingCardsCardShippingFail: t.procedure
    .input(
      type({
        card: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersIssuingCardsCardShippingReturn: t.procedure
    .input(
      type({
        card: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersIssuingCardsCardShippingShip: t.procedure
    .input(
      type({
        card: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersRefundsRefundExpire: t.procedure
    .input(type({ refund: 'string' }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTerminalReadersReaderPresentPaymentMethod: t.procedure
    .input(
      type({
        reader: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TestHelpersTestClocks: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TestHelpersTestClockSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/test_helpers\/test_clocks/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTestClocks: t.procedure.output(TestHelpersTestClockSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TestHelpersTestClocksTestClock: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        test_clock: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TestHelpersTestClockSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TestHelpersTestClocksTestClock: t.procedure
    .input(
      type({
        test_clock: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedTestHelpersTestClockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTestClocksTestClockAdvance: t.procedure
    .input(
      type({
        test_clock: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TestHelpersTestClockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryInboundTransfersIdFail: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryInboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryInboundTransfersIdReturn: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryInboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryInboundTransfersIdSucceed: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryInboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundPaymentsIdFail: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundPaymentsIdPost: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundPaymentsIdReturn: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundTransfersOutboundTransferFail: t.procedure
    .input(
      type({
        outbound_transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundTransfersOutboundTransferPost: t.procedure
    .input(
      type({
        outbound_transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundTransfersOutboundTransferReturn: t.procedure
    .input(
      type({
        outbound_transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryReceivedCredits: t.procedure
    .output(TreasuryReceivedCreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryReceivedDebits: t.procedure
    .output(TreasuryReceivedDebitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure.output(TokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TokensToken: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        token: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Topups: t.procedure
    .input(
      type({
        'amount?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'canceled' | 'failed' | 'pending' | 'succeeded'",
      }),
    )
    .output(
      type({
        data: type(TopupSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/topups/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Topups: t.procedure.output(TopupSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TopupsTopup: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        topup: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TopupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TopupsTopup: t.procedure
    .input(
      type({
        topup: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TopupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TopupsTopupCancel: t.procedure
    .input(
      type({
        topup: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TopupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transfers: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'destination?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'transfer_group?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TransferSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/transfers/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Transfers: t.procedure.output(TransferSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransfersIdReversals: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TransferReversalSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TransfersIdReversals: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TransferReversalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersTransfer: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TransfersTransfer: t.procedure
    .input(
      type({
        transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersTransferReversalsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TransferReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TransfersTransferReversalsId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TransferReversalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryCreditReversals: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'received_credit?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'canceled' | 'posted' | 'processing'",
      }),
    )
    .output(
      type({
        data: type(TreasuryCreditReversalSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryCreditReversals: t.procedure.output(TreasuryCreditReversalSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TreasuryCreditReversalsCreditReversal: t.procedure
    .input(
      type({
        credit_reversal: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(TreasuryCreditReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryDebitReversals: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'received_debit?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'resolution?': "'lost' | 'won'",
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'canceled' | 'completed' | 'processing'",
      }),
    )
    .output(
      type({
        data: type(TreasuryDebitReversalSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryDebitReversals: t.procedure.output(TreasuryDebitReversalSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TreasuryDebitReversalsDebitReversal: t.procedure
    .input(
      type({
        debit_reversal: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      }),
    )
    .output(TreasuryDebitReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryFinancialAccounts: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TreasuryFinancialAccountSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/treasury\/financial_accounts/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryFinancialAccounts: t.procedure
    .output(TreasuryFinancialAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryFinancialAccountsFinancialAccount: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryFinancialAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryFinancialAccountsFinancialAccount: t.procedure
    .input(
      type({
        financial_account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryFinancialAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryFinancialAccountsFinancialAccountFeatures: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryFinancialAccountFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryFinancialAccountsFinancialAccountFeatures: t.procedure
    .input(
      type({
        financial_account: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryFinancialAccountFeaturesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryInboundTransfers: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'canceled' | 'failed' | 'processing' | 'succeeded'",
      }),
    )
    .output(
      type({
        data: type(TreasuryInboundTransferSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryInboundTransfers: t.procedure.output(TreasuryInboundTransferSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TreasuryInboundTransfersId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryInboundTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryInboundTransfersInboundTransferCancel: t.procedure
    .input(
      type({
        inbound_transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryInboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryOutboundPayments: t.procedure
    .input(
      type({
        'customer?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'canceled' | 'failed' | 'posted' | 'processing' | 'returned'",
      }),
    )
    .output(
      type({
        data: type(TreasuryOutboundPaymentSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/treasury\/outbound_payments/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryOutboundPayments: t.procedure.output(TreasuryOutboundPaymentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TreasuryOutboundPaymentsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryOutboundPaymentsIdCancel: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryOutboundTransfers: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'canceled' | 'failed' | 'posted' | 'processing' | 'returned'",
      }),
    )
    .output(
      type({
        data: type(TreasuryOutboundTransferSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryOutboundTransfers: t.procedure
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryOutboundTransfersOutboundTransfer: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        outbound_transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryOutboundTransfersOutboundTransferCancel: t.procedure
    .input(
      type({
        outbound_transfer: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryReceivedCredits: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'linked_flows?': type({
          source_flow_type: "'credit_reversal' | 'other' | 'outbound_payment' | 'payout'",
        }),
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'failed' | 'succeeded'",
      }),
    )
    .output(
      type({
        data: type(TreasuryReceivedCreditSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryReceivedCreditsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryReceivedCreditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryReceivedDebits: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'failed' | 'succeeded'",
      }),
    )
    .output(
      type({
        data: type(TreasuryReceivedDebitSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryReceivedDebitsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryReceivedDebitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryTransactionEntries: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'effective_at?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'order_by?': "'created' | 'effective_at'",
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'transaction?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(TreasuryTransactionEntrySchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/treasury\/transaction_entries/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryTransactionEntriesId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryTransactionEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryTransactions: t.procedure
    .input(
      type({
        'created?': type(
          type({
            'gt?': 'number.integer',
            'gte?': 'number.integer',
            'lt?': 'number.integer',
            'lte?': 'number.integer',
          }),
        ).or('number.integer'),
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        financial_account: 'string',
        'limit?': 'number.integer',
        'order_by?': "'created' | 'posted_at'",
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'status?': "'open' | 'posted' | 'void'",
        'status_transitions?': type({
          'posted_at?': type(
            type({
              'gt?': 'number.integer',
              'gte?': 'number.integer',
              'lt?': 'number.integer',
              'lte?': 'number.integer',
            }),
          ).or('number.integer'),
        }),
      }),
    )
    .output(
      type({
        data: type(TreasuryTransactionSchema).array().describe('Details about each object.'),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryTransactionsId: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(TreasuryTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhookEndpoints: t.procedure
    .input(
      type({
        'ending_before?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        'limit?': 'number.integer',
        'starting_after?': type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(
      type({
        data: type(WebhookEndpointSchema).array(),
        has_more: type('boolean').describe(
          'True if this list has another page of items after this one that can be fetched.',
        ),
        object: type("'list'").describe(
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        ),
        url: type('string')
          .and(/^\/v1\/webhook_endpoints/)
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The URL where this list can be accessed.'),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebhookEndpoints: t.procedure.output(WebhookEndpointSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WebhookEndpointsWebhookEndpoint: t.procedure
    .input(
      type({
        'expand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
        webhook_endpoint: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(WebhookEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebhookEndpointsWebhookEndpoint: t.procedure
    .input(
      type({
        webhook_endpoint: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(WebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhookEndpointsWebhookEndpoint: t.procedure
    .input(
      type({
        webhook_endpoint: type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      }),
    )
    .output(DeletedWebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
