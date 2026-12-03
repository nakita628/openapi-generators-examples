import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountCurrencySchema,
  AddressSchema,
  AmountNullableSchema,
  AmountSchema,
  BalanceReportGroupingSchema,
  BalanceTokenSchema,
  BillingAddressSchema,
  BusinessAccountResponseSchema,
  BusinessAccountTokenSchema,
  BusinessAccountTransactionTokenSchema,
  BusinessAccountTransferTokenSchema,
  CancelUrlSchema,
  CaptureResponseSchema,
  CaptureStatusSchema,
  CaptureTokenSchema,
  ChargebackTokenSchema,
  ClientLinkRequestSchema,
  ClientLinkResponseSchema,
  ConnectBalanceTransferTokenSchema,
  ConnectRouteTokenSchema,
  CreateDraftTransferRequestSchema,
  CreateReportRequestSchema,
  CreateWebhookSchema,
  CreatedAtSchema,
  CreditDebitIndicatorSchema,
  CurrenciesSchema,
  CustomerResponseSchema,
  CustomerTokenSchema,
  DescriptionSchema,
  DisputeDefenseTokenSchema,
  DisputeEmbedSchema,
  DisputeSortResponseDueBeforeSchema,
  DisputeSortUpdatedAtSchema,
  DisputeStatusSchema,
  DisputeTokenSchema,
  DraftTransferResponseSchema,
  DraftTransferStatusSchema,
  DraftTransferTokenSchema,
  DueDateSchema,
  EntityBalanceReportSchema,
  EntityBalanceSchema,
  EntityBalanceTransactionSchema,
  EntityBalanceTransferResponseSchema,
  EntityBalanceTransferSchema,
  EntityCapabilitySchema,
  EntityChargebackSchema,
  EntityClientSchema,
  EntityCustomerSchema,
  EntityDisputeDefenseSchema,
  EntityDisputeEmbeddedSchema,
  EntityFileSchema,
  EntityInvoiceSchema,
  EntityMethodGetSchema,
  EntityOnboardingStatusSchema,
  EntityOrganizationSchema,
  EntityPairingCodeSchema,
  EntityPayoutResponseSchema,
  EntityPermissionSchema,
  EntityReportSchema,
  EntitySession2Schema,
  EntitySettlementBaseSchema,
  EntitySettlementSchema,
  EntityTerminalSchema,
  EntityUnmatchedCreditTransferSchema,
  EntityWebhookEventSchema,
  EntityWebhookSchema,
  EvidenceTypeSchema,
  FilePurposeSchema,
  FileTokenSchema,
  GiftcardSchema,
  InvoiceTokenSchema,
  IssuerSchema,
  LineCategoriesSchema,
  ListBusinessAccountResponseSchema,
  ListCaptureResponseSchema,
  ListCountSchema,
  ListCustomerResponseSchema,
  ListEntityBalanceSchema,
  ListEntityChargebackSchema,
  ListEntityClientSchema,
  ListEntityDisputeDefenseSchema,
  ListEntityDisputeSchema,
  ListEntityFileSchema,
  ListEntityInvoiceSchema,
  ListEntityMethodAllSchema,
  ListEntityMethodSchema,
  ListEntityPayoutSchema,
  ListEntityPermissionSchema,
  ListEntityTerminalSchema,
  ListEntityUnmatchedCreditTransferSchema,
  ListEntityWebhookSchema,
  ListLinksSchema,
  ListMandateResponseSchema,
  ListPaymentResponseSchema,
  ListProfileResponseSchema,
  ListRefundResponseSchema,
  ListRouteGetResponseSchema,
  ListSalesInvoiceResponseSchema,
  ListSettlementCaptureResponseSchema,
  ListSettlementChargebackResponseSchema,
  ListSettlementPaymentResponseSchema,
  ListSettlementRefundResponseSchema,
  ListSubscriptionResponseSchema,
  Locale2Schema,
  LocaleSchema,
  MandateRequestSchema,
  MandateResponseSchema,
  MandateScopesSchema,
  MandateTokenSchema,
  MetadataSchema,
  MethodIdSchema,
  MethodIdWithIssuerSchema,
  MethodIncludeWalletsParameterSchema,
  MethodRequestSchema,
  MethodResourceParameterSchema,
  ModeSchema,
  NextSettlementIdSchema,
  OauthTestmodeCreateSchema,
  OauthTestmodeSchema,
  OnboardingVatRegulationSchema,
  OpenSettlementIdSchema,
  OrganizationTokenSchema,
  PaymentAddressSchema,
  PaymentLineItemSchema,
  PaymentLinkMethodsSchema,
  PaymentLinkResponseSchema,
  PaymentLinkSequenceTypeSchema,
  PaymentLinkTokenSchema,
  PaymentRequestSchema,
  PaymentResponseSchema,
  PaymentTokenSchema,
  PayoutRequestSchema,
  PermissionTokenSchema,
  ProfileIdSchema,
  ProfileRequestSchema,
  ProfileResponseSchema,
  ProfileTokenSchema,
  RedirectUrlSchema,
  RefundRequestSchema,
  RefundResponseSchema,
  RefundTokenSchema,
  ReportTokenSchema,
  ResolutionTypeSchema,
  RestrictPaymentMethodsToCountrySchema,
  RouteCreateResponseSchema,
  RouteDestinationTypeSchema,
  RouteGetResponseSchema,
  SalesInvoiceRequestSchema,
  SalesInvoiceResponseSchema,
  SalesInvoiceTokenSchema,
  SequenceTypeSchema,
  SessionRequestSchema,
  SessionResponseSchema,
  SessionTokenSchema,
  SettlementConvenienceLinksSchema,
  SettlementTokenSchema,
  ShipmentTokenSchema,
  ShippingAddressSchema,
  SortingSchema,
  SubscriptionMethodSchema,
  SubscriptionResponseSchema,
  SubscriptionStatusSchema,
  SubscriptionTokenSchema,
  TerminalPairingCodeTokenSchema,
  TerminalTokenSchema,
  TestmodeCreateSchema,
  TestmodePatchSchema,
  TestmodeSchema,
  TransactionResponseSchema,
  TransferRequestSchema,
  TransferResponseSchema,
  UnmatchedCreditTransferActionResponseSchema,
  UnmatchedCreditTransferTokenSchema,
  UpdateValuesSalesInvoiceSchema,
  UrlNullableSchema,
  UrlSchema,
  VerificationOfPayeeRequestSchema,
  VerificationOfPayeeResponseSchema,
  VoucherSchema,
  WebhookEventTokenSchema,
  WebhookEventTypesSchema,
  WebhookTokenSchema,
  WebhookUrlSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Balances: t.procedure
    .input(
      type({
        'currency?': 'string | null',
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          balances: type(ListEntityBalanceSchema)
            .array()
            .describe(
              'An array of balance objects. For a complete reference of\nthe balance object, refer to the [Get balance endpoint](get-balance) documentation.',
            ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceId: t.procedure
    .input(type({ balanceId: BalanceTokenSchema, 'testmode?': 'boolean' }))
    .output(EntityBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesPrimary: t.procedure.output(EntityBalanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2BalancesBalanceIdReport: t.procedure
    .input(
      type({
        balanceId: BalanceTokenSchema,
        from: 'string',
        until: 'string',
        'grouping?': BalanceReportGroupingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(EntityBalanceReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceIdTransactions: t.procedure
    .input(
      type({
        balanceId: BalanceTokenSchema,
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          balance_transactions: type(EntityBalanceTransactionSchema)
            .array()
            .describe('An array of balance transaction objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Reports: t.procedure.input(CreateReportRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ReportsReportId: t.procedure
    .input(type({ reportId: ReportTokenSchema }))
    .output(EntityReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Settlements: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'balanceId?': type(BalanceTokenSchema).or('null'),
        'year?': 'string | null',
        'month?': 'string | null',
        'currencies?': type(CurrenciesSchema).or('null'),
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          settlements: type(EntitySettlementSchema)
            .array()
            .describe(
              'An array of settlement objects. For a complete reference\nof the settlement object, refer to the [Get settlement endpoint](get-settlement) documentation.',
            ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementId: t.procedure
    .input(type({ settlementId: SettlementTokenSchema }))
    .output(EntitySettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsOpen: t.procedure
    .output(
      type(EntitySettlementBaseSchema).and(
        type({ 'id?': OpenSettlementIdSchema, '_links?': SettlementConvenienceLinksSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsNext: t.procedure
    .output(
      type(EntitySettlementBaseSchema).and(
        type({ 'id?': NextSettlementIdSchema, '_links?': SettlementConvenienceLinksSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdPayments: t.procedure
    .input(
      type({
        settlementId: SettlementTokenSchema,
        'from?': PaymentTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'profileId?': ProfileTokenSchema,
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'payments?': type(ListSettlementPaymentResponseSchema)
            .array()
            .describe('An array of payment objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdCaptures: t.procedure
    .input(
      type({
        settlementId: SettlementTokenSchema,
        'from?': CaptureTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'embed?': 'string | null',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          captures: type(ListSettlementCaptureResponseSchema)
            .array()
            .describe('An array of capture objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdRefunds: t.procedure
    .input(
      type({
        settlementId: SettlementTokenSchema,
        'from?': RefundTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'embed?': 'string | null',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          refunds: type(ListSettlementRefundResponseSchema)
            .array()
            .describe('An array of refund objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdChargebacks: t.procedure
    .input(
      type({
        settlementId: SettlementTokenSchema,
        'from?': ChargebackTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'embed?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          chargebacks: type(ListSettlementChargebackResponseSchema)
            .array()
            .describe('A list of chargeback objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Invoices: t.procedure
    .input(
      type({
        'reference?': 'string | null',
        'year?': 'string | null',
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          invoices: type(ListEntityInvoiceSchema)
            .array()
            .describe(
              'An array of invoice objects. For a complete reference of\nthe invoice object, refer to the [Get invoice endpoint](get-invoice) documentation.',
            ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicesInvoiceId: t.procedure
    .input(type({ invoiceId: InvoiceTokenSchema }))
    .output(EntityInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Permissions: t.procedure
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          permissions: type(ListEntityPermissionSchema)
            .array()
            .describe('An array of permission objects.'),
        }),
        _links: type({
          self: UrlSchema.describe('The URL to the current set of items.'),
          documentation: UrlSchema,
        }).describe(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PermissionsPermissionId: t.procedure
    .input(type({ permissionId: PermissionTokenSchema, 'testmode?': 'boolean' }))
    .output(EntityPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrganizationsOrganizationId: t.procedure
    .input(type({ organizationId: OrganizationTokenSchema, 'testmode?': 'boolean' }))
    .output(EntityOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrganizationsMe: t.procedure.output(EntityOrganizationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2OrganizationsMePartner: t.procedure
    .output(
      type({
        resource: type('string').describe(
          'Indicates the response contains a partner status object. Will always contain the string `partner` for\nthis endpoint.',
        ),
        partnerType: type("'oauth' | 'signuplink' | 'useragent' | null").describe(
          'Indicates the type of partner. Will be `null` if the currently authenticated organization is not\nenrolled as a partner.',
        ),
        'isCommissionPartner?': type('boolean').describe(
          'Whether the current organization is receiving commissions.',
        ),
        'userAgentTokens?': type(
          type({
            'token?': type('string').describe('The unique User-Agent token.'),
            'startsAt?': type('string').describe(
              'The date from which the token is active, in ISO 8601 format.',
            ),
            'endsAt?': type('string | null').describe(
              'The date until when the token will be active, in ISO 8601 format. Will be `null` if the token\ndoes not have an end date (yet).',
            ),
          }),
        )
          .array()
          .describe(
            'Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if\nthey were in the past.',
          ),
        'partnerContractSignedAt?': type('string | null').describe(
          'The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed\n(yet).',
        ),
        'partnerContractUpdateAvailable?': type('boolean').describe(
          "Whether an update to the partner contract is available and requiring the organization's agreement.",
        ),
        'partnerContractExpiresAt?': type('string').describe(
          'The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no\nexpiration date (yet).',
        ),
        '_links?': type({
          'self?': UrlSchema,
          'signuplink?': UrlSchema.describe(
            'The URL that can be used to have new organizations sign up and be automatically linked to this\npartner. Will be omitted if the partner is not of type `signuplink`.',
          ),
          'documentation?': UrlSchema,
        }).describe(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Profiles: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          profiles: type(ListProfileResponseSchema)
            .array()
            .describe('An array of profile objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Profiles: t.procedure
    .input(ProfileRequestSchema)
    .output(ProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProfilesProfileId: t.procedure
    .input(type({ profileId: ProfileTokenSchema, 'testmode?': 'boolean' }))
    .output(ProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileId: t.procedure
    .input(type({ profileId: ProfileTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ProfilesProfileId: t.procedure
    .input(
      type({
        profileId: ProfileTokenSchema,
        'name?': type('string | null').describe(
          "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
        ),
        'website?': type('string | null').describe(
          "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
        ),
        'email?': type('string | null').describe(
          "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        ),
        'phone?': type('string | null').describe(
          "The phone number associated with the profile's trade name or brand.",
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe("The products or services offered by the profile's website or application."),
        'countriesOfActivity?': type('string[] | null').describe(
          "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        ),
        'businessCategory?': type('string | null').describe(
          "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
        ),
        'mode?': ModeSchema.describe(
          'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
        ),
      }),
    )
    .output(ProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProfilesMe: t.procedure.output(ProfileResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2OnboardingMe: t.procedure.output(EntityOnboardingStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2OnboardingMe: t.procedure
    .input(
      type({
        'organization?': type({
          'name?': type('string').describe('The name of the organization.'),
          'address?': AddressSchema.describe('The address of the organization.'),
          'registrationNumber?': type('string').describe(
            'The registration number of the organization at their local chamber of commerce.',
          ),
          'vatNumber?': type('string | null').describe(
            'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
          ),
          'vatRegulation?': OnboardingVatRegulationSchema,
        }),
        'profile?': type({
          'name?': type('string').describe(
            "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
          ),
          'url?': type('string').describe(
            "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
          ),
          'email?': type('string').describe(
            "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
          ),
          'phone?': type('string').describe(
            "The phone number associated with the profile's trade name or brand.",
          ),
          'description?': type('string | null').describe(
            "The products or services offered by the profile's website or application.",
          ),
          'businessCategory?': type('string').describe(
            "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Capabilities: t.procedure
    .output(
      type({
        count: type('number.integer').describe('The number of items in this result set.'),
        _embedded: type({ capabilities: type(EntityCapabilitySchema).array() }),
        _links: type({ 'documentation?': UrlSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Clients: t.procedure
    .input(
      type({
        'embed?': 'string | null',
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
      }),
    )
    .output(
      type({
        'count?': ListCountSchema,
        '_embedded?': type({
          'clients?': type(
            type(ListEntityClientSchema).and(
              type({
                '_embedded?': type({
                  'organization?': EntityOrganizationSchema,
                  'onboarding?': EntityOnboardingStatusSchema,
                  'capabilities?': type(EntityCapabilitySchema).array(),
                }),
              }),
            ),
          )
            .array()
            .describe(
              'An array of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
            ),
        }),
        '_links?': ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ClientsOrganizationId: t.procedure
    .input(type({ organizationId: OrganizationTokenSchema, 'embed?': 'string | null' }))
    .output(
      type(EntityClientSchema).and(
        type({
          '_embedded?': type({
            'organization?': EntityOrganizationSchema,
            'onboarding?': EntityOnboardingStatusSchema,
            'capabilities?': type(EntityCapabilitySchema).array(),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ClientLinks: t.procedure
    .input(ClientLinkRequestSchema)
    .output(ClientLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'eventTypes?': WebhookEventTypesSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          webhooks: type(ListEntityWebhookSchema).array().describe('A list of webhooks.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
    .input(
      type({
        name: type('string').describe('A name that identifies the webhook.'),
        url: type('string').describe(
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
        ),
        eventTypes: type(
          type(WebhookEventTypesSchema)
            .array()
            .describe(
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            ),
        ).or(WebhookEventTypesSchema),
        'testmode?': OauthTestmodeCreateSchema,
      }),
    )
    .output(CreateWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(type({ webhookId: WebhookTokenSchema, 'testmode?': 'boolean' }))
    .output(EntityWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(type({ webhookId: WebhookTokenSchema, 'testmode?': OauthTestmodeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WebhooksWebhookId: t.procedure
    .input(
      type({
        webhookId: WebhookTokenSchema,
        'name?': type('string').describe('A name that identifies the webhook.'),
        'url?': type('string').describe(
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
        ),
        'eventTypes?': type(
          type(WebhookEventTypesSchema)
            .array()
            .describe(
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            ),
        ).or(WebhookEventTypesSchema),
        'testmode?': TestmodePatchSchema,
      }),
    )
    .output(EntityWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WebhooksWebhookIdPing: t.procedure
    .input(type({ webhookId: WebhookTokenSchema, 'testmode?': OauthTestmodeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsWebhookEventId: t.procedure
    .input(type({ webhookEventId: WebhookEventTokenSchema, 'testmode?': 'boolean' }))
    .output(EntityWebhookEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConnectBalanceTransfers: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          connect_balance_transfers: type(EntityBalanceTransferResponseSchema)
            .array()
            .describe('A list of Connect balance transfers.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ConnectBalanceTransfers: t.procedure
    .input(EntityBalanceTransferSchema)
    .output(EntityBalanceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConnectBalanceTransfersBalanceTransferId: t.procedure
    .input(type({ balanceTransferId: ConnectBalanceTransferTokenSchema, 'testmode?': 'boolean' }))
    .output(EntityBalanceTransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payments: t.procedure
    .input(
      type({
        'from?': PaymentTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'profileId?': ProfileTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'payments?': type(ListPaymentResponseSchema)
            .array()
            .describe('An array of payment objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payments: t.procedure
    .input(type({ 'include?': 'string | null', body: PaymentRequestSchema }))
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentId: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        'include?': 'string | null',
        'embed?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(PaymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentsPaymentId: t.procedure
    .input(type({ paymentId: PaymentTokenSchema, 'testmode?': TestmodeCreateSchema }))
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PaymentsPaymentId: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        'description?': DescriptionSchema,
        'redirectUrl?': RedirectUrlSchema,
        'cancelUrl?': CancelUrlSchema,
        'webhookUrl?': WebhookUrlSchema,
        'metadata?': MetadataSchema,
        'method?': MethodRequestSchema,
        'locale?': Locale2Schema,
        'dueDate?': DueDateSchema,
        'restrictPaymentMethodsToCountry?': RestrictPaymentMethodsToCountrySchema,
        'testmode?': TestmodePatchSchema,
        'issuer?': IssuerSchema,
        'billingAddress?': BillingAddressSchema,
        'shippingAddress?': ShippingAddressSchema,
        'billingEmail?': 'string',
      }),
    )
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdReleaseAuthorization: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        'profileId?': ProfileIdSchema,
        'testmode?': TestmodeCreateSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UnmatchedCreditTransfers: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'unmatched-credit-transfers': type(ListEntityUnmatchedCreditTransferSchema)
            .array()
            .describe('An array of unmatched credit transfer objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UnmatchedCreditTransfersUnmatchedCreditTransferId: t.procedure
    .input(type({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }))
    .output(EntityUnmatchedCreditTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch: t.procedure
    .input(
      type({
        unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema,
        paymentIds: type(PaymentTokenSchema)
          .array()
          .describe('The IDs of the payments to match against the unmatched credit transfer.'),
      }),
    )
    .output(UnmatchedCreditTransferActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn: t.procedure
    .input(type({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }))
    .output(UnmatchedCreditTransferActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Sessions: t.procedure
    .input(SessionRequestSchema)
    .output(SessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SessionsSessionId: t.procedure
    .input(type({ sessionId: SessionTokenSchema }))
    .output(SessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Methods: t.procedure
    .input(
      type({
        'sequenceType?': SequenceTypeSchema,
        'locale?': LocaleSchema,
        'amount?': AmountSchema,
        'resource?': MethodResourceParameterSchema,
        'billingCountry?': 'string',
        'includeWallets?': MethodIncludeWalletsParameterSchema,
        'orderLineCategories?': LineCategoriesSchema,
        'profileId?': ProfileTokenSchema,
        'include?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: type('number.integer').describe(
          'The number of payment method objects in this result set.\nResults are **not** paginated.',
        ),
        _embedded: type({
          methods: type(ListEntityMethodSchema)
            .array()
            .describe(
              'An array of payment method objects. For a complete\nreference of the payment method object, refer\nto the [Get payment method endpoint](get-method)\ndocumentation.',
            ),
        }),
        _links: type({ self: UrlSchema, documentation: UrlSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MethodsAll: t.procedure
    .input(
      type({
        'locale?': LocaleSchema,
        'amount?': AmountSchema,
        'include?': 'string | null',
        'sequenceType?': SequenceTypeSchema,
        'profileId?': ProfileTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: type('number.integer').describe(
          'The number of payment method objects in this result set. Results are **not** paginated.',
        ),
        _embedded: type({
          methods: type(ListEntityMethodAllSchema)
            .array()
            .describe(
              'An array of payment method objects. For a complete\nreference of the payment method object, refer to the [Get payment method endpoint](get-method)\ndocumentation.',
            ),
        }),
        _links: type({ self: UrlSchema, documentation: UrlSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MethodsMethodId: t.procedure
    .input(
      type({
        methodId: MethodIdSchema,
        'locale?': LocaleSchema,
        'currency?': 'string',
        'profileId?': ProfileTokenSchema,
        'include?': 'string | null',
        'sequenceType?': SequenceTypeSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(EntityMethodGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProfilesProfileIdMethodsMethodId: t.procedure
    .input(type({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }))
    .output(EntityMethodGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileIdMethodsMethodId: t.procedure
    .input(type({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: t.procedure
    .input(
      type({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'contractId?': type('string | null').describe(
          'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
        ),
      }),
    )
    .output(type(GiftcardSchema).or(VoucherSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: t.procedure
    .input(
      type({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRefunds: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        'from?': RefundTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'embed?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          refunds: type(ListRefundResponseSchema).array().describe('An array of refund objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdRefunds: t.procedure
    .input(type({ paymentId: PaymentTokenSchema, body: RefundRequestSchema }))
    .output(RefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRefundsRefundId: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        refundId: RefundTokenSchema,
        'embed?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(RefundResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentsPaymentIdRefundsRefundId: t.procedure
    .input(
      type({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema, 'testmode?': 'boolean' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Refunds: t.procedure
    .input(
      type({
        'from?': RefundTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'embed?': 'string | null',
        'profileId?': ProfileTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          refunds: type(ListRefundResponseSchema).array().describe('An array of refund objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdChargebacks: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        'from?': ChargebackTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'embed?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          chargebacks: type(ListEntityChargebackSchema)
            .array()
            .describe('A list of chargeback objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdChargebacksChargebackId: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        chargebackId: ChargebackTokenSchema,
        'embed?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(EntityChargebackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Chargebacks: t.procedure
    .input(
      type({
        'from?': ChargebackTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'embed?': 'string | null',
        'sort?': SortingSchema,
        'profileId?': type(ProfileTokenSchema).or('null'),
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          chargebacks: type(ListEntityChargebackSchema)
            .array()
            .describe('A list of chargeback objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdCaptures: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        'from?': CaptureTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'embed?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          captures: type(ListCaptureResponseSchema)
            .array()
            .describe('An array of capture objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdCaptures: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        'resource?': type('string').describe(
          'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
        ),
        'id?': CaptureTokenSchema.describe(
          'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
        ),
        'mode?': ModeSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The description of the capture.'),
        'amount?': AmountNullableSchema.describe(
          'The amount captured. If no amount is provided, the full authorized amount is captured.',
        ),
        'status?': CaptureStatusSchema,
        'metadata?': MetadataSchema,
        'shipmentId?': type(ShipmentTokenSchema)
          .or('null')
          .describe(
            'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
          ),
        'settlementId?': type(SettlementTokenSchema)
          .or('null')
          .describe(
            'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
          ),
        'createdAt?': CreatedAtSchema,
        'testmode?': TestmodeCreateSchema,
        '_links?': type({
          self: UrlSchema,
          payment: UrlSchema.describe(
            'The API resource URL of the [payment](get-payment) that this capture belongs to.',
          ),
          'settlement?': UrlNullableSchema.describe(
            'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
          ),
          'shipment?': UrlNullableSchema.describe(
            "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
          ),
          documentation: UrlSchema,
        }).describe(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
      }),
    )
    .output(CaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdCapturesCaptureId: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        captureId: CaptureTokenSchema,
        'embed?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(CaptureResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WalletsApplepaySessions: t.procedure
    .input(
      type({
        validationUrl: type('string').describe(
          'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
        ),
        domain: type('string').describe(
          "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
        ),
        'profileId?': type(ProfileTokenSchema)
          .or('null')
          .describe(
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
          ),
      }),
    )
    .output(EntitySession2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinks: t.procedure
    .input(
      type({
        'from?': PaymentLinkTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'payment_links?': type(PaymentLinkResponseSchema)
            .array()
            .describe('An array of payment link objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentLinks: t.procedure
    .input(
      type({
        'resource?': type('string').describe(
          'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
        ),
        'id?': PaymentLinkTokenSchema.describe(
          'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
        ),
        'mode?': ModeSchema,
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
          ),
        'amount?': AmountNullableSchema.describe(
          'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
        ),
        'minimumAmount?': AmountNullableSchema.describe(
          'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
        ),
        'archived?': type('boolean').describe(
          'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
        ),
        'redirectUrl?': type('string | null').describe(
          'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
        ),
        'webhookUrl?': type('string | null').describe(
          "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
        ),
        'lines?': type(type(PaymentLineItemSchema).array())
          .or('null')
          .describe(
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
          ),
        'billingAddress?': PaymentAddressSchema.describe(
          "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        ),
        'shippingAddress?': PaymentAddressSchema.describe(
          "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        ),
        'profileId?': type('string | null').describe(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
        ),
        'reusable?': type('boolean | null').describe(
          'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
        ),
        'createdAt?': CreatedAtSchema,
        'paidAt?': type('string | null').describe(
          'The date and time the payment link became paid, in ISO 8601 format.',
        ),
        'expiresAt?': type('string | null').describe(
          'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
        ),
        'allowedMethods?': PaymentLinkMethodsSchema,
        'applicationFee?': type({
          amount: AmountSchema.describe(
            "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
          ),
          description: type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            ),
        }).describe(
          "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
        ),
        'sequenceType?': PaymentLinkSequenceTypeSchema.describe(
          'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
        ),
        'customerId?': type('string | null').describe(
          '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
        ),
        'testmode?': TestmodeCreateSchema,
        '_links?': type({
          self: UrlSchema,
          paymentLink: UrlSchema.describe(
            'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
          ),
        }).describe(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinksPaymentLinkId: t.procedure
    .input(type({ paymentLinkId: PaymentLinkTokenSchema, 'testmode?': 'boolean' }))
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentLinksPaymentLinkId: t.procedure
    .input(type({ paymentLinkId: PaymentLinkTokenSchema, 'testmode?': TestmodeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PaymentLinksPaymentLinkId: t.procedure
    .input(
      type({
        paymentLinkId: PaymentLinkTokenSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
          ),
        'minimumAmount?': AmountSchema.describe(
          'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
        ),
        'archived?': type('boolean').describe(
          'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
        ),
        'allowedMethods?': PaymentLinkMethodsSchema,
        'lines?': type(type(PaymentLineItemSchema).array())
          .or('null')
          .describe(
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
          ),
        'billingAddress?': PaymentAddressSchema.describe(
          "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        ),
        'shippingAddress?': PaymentAddressSchema.describe(
          "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        ),
        'testmode?': TestmodePatchSchema,
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinksPaymentLinkIdPayments: t.procedure
    .input(
      type({
        paymentLinkId: PaymentLinkTokenSchema,
        'from?': PaymentTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'payments?': type(ListPaymentResponseSchema)
            .array()
            .describe('An array of payment objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Terminals: t.procedure
    .input(
      type({
        'from?': TerminalTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'terminals?': type(ListEntityTerminalSchema)
            .array()
            .describe('An array of terminal objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsTerminalId: t.procedure
    .input(type({ terminalId: TerminalTokenSchema, 'testmode?': 'boolean' }))
    .output(EntityTerminalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsPairingCodes: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'profileId?': 'string',
      }),
    )
    .output(
      type({
        'count?': ListCountSchema,
        '_embedded?': type({
          'terminal-pairing-codes?': type(type({}))
            .array()
            .describe(
              'An array of terminal pairing code objects. For a complete reference of the terminal pairing code\nobject, refer to the [Get terminal pairing code endpoint](terminals-get-pairing-code)\ndocumentation.',
            ),
        }),
        '_links?': ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsPairingCodes: t.procedure
    .input(
      type({
        'include?': 'string | null',
        profileId: type('string').describe('The ID of the profile to pair the terminal with.'),
      }),
    )
    .output(EntityPairingCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsPairingCodesPairingCodeId: t.procedure
    .input(type({ pairingCodeId: TerminalPairingCodeTokenSchema, 'include?': 'string | null' }))
    .output(EntityPairingCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TerminalsPairingCodesPairingCodeId: t.procedure
    .input(type({ pairingCodeId: TerminalPairingCodeTokenSchema }))
    .output(EntityPairingCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdDisputes: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        'testmode?': 'boolean',
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
      }),
    )
    .output(
      type({
        'count?': ListCountSchema,
        '_embedded?': type({ 'disputes?': type(EntityDisputeEmbeddedSchema).array() }),
        '_links?': ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disputes: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'status?': DisputeStatusSchema,
        'paymentId?': PaymentTokenSchema,
        'sort[responseDueBefore]?': DisputeSortResponseDueBeforeSchema,
        'sort[updatedAt]?': DisputeSortUpdatedAtSchema,
        'updatedSince?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'cursor?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        'count?': ListCountSchema,
        'updatedUntil?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list\nrequests.',
          ),
        '_embedded?': type({
          'disputes?': type(ListEntityDisputeSchema)
            .array()
            .describe('An array of dispute objects.'),
        }),
        '_links?': ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeId: t.procedure
    .input(
      type({ disputeId: DisputeTokenSchema, 'embed?': DisputeEmbedSchema, 'testmode?': 'boolean' }),
    )
    .output(EntityDisputeEmbeddedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdDefenses: t.procedure
    .input(
      type({
        disputeId: DisputeTokenSchema,
        'testmode?': 'boolean',
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
      }),
    )
    .output(
      type({
        'count?': ListCountSchema,
        '_embedded?': type({
          'disputeDefenses?': type(ListEntityDisputeDefenseSchema)
            .array()
            .describe('An array of dispute defense objects.'),
        }),
        '_links?': ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdDefenses: t.procedure
    .input(
      type({
        disputeId: DisputeTokenSchema,
        'testmode?': 'boolean',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe('Additional information about the defense.'),
        evidence: type(
          type(
            type({
              fileId: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The ID of an uploaded evidence file.'),
              'description?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              )
                .or('null')
                .describe('A short description of the evidence.'),
              type: EvidenceTypeSchema,
            }),
          ).array(),
        ).and(type('unknown[] <= 50')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdResolutions: t.procedure
    .input(
      type({ disputeId: DisputeTokenSchema, 'testmode?': 'boolean', type: ResolutionTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdDefensesDefenseId: t.procedure
    .input(
      type({
        disputeId: DisputeTokenSchema,
        defenseId: DisputeDefenseTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(EntityDisputeDefenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Files: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'from?': 'string | null',
        'purpose?': FilePurposeSchema,
      }),
    )
    .output(
      type({
        '_embedded?': type({ 'files?': type(ListEntityFileSchema).array() }),
        'count?': ListCountSchema,
        '_links?': type({ 'self?': UrlSchema, 'documentation?': UrlSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Files: t.procedure.output(EntityFileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FilesFileId: t.procedure
    .input(type({ fileId: FileTokenSchema }))
    .output(EntityFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRoutes: t.procedure
    .input(type({ paymentId: PaymentTokenSchema, 'testmode?': 'boolean' }))
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          routes: type(ListRouteGetResponseSchema).array().describe('An array of route objects.'),
        }),
        _links: type({
          'self?': UrlSchema.describe('The URL to the current set of items.'),
          'documentation?': UrlSchema,
        }).describe(
          'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdRoutes: t.procedure
    .input(
      type({
        paymentId: PaymentTokenSchema,
        amount: AmountSchema.describe('The amount to be routed.'),
        destination: type({
          type: RouteDestinationTypeSchema,
          organizationId: OrganizationTokenSchema.describe(
            'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
          ),
        }).describe('The destination of the route.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Description shown in reports.'),
      }),
    )
    .output(RouteCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRoutesRouteId: t.procedure
    .input(type({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }))
    .output(RouteGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      type({
        'from?': CustomerTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          customers: type(ListCustomerResponseSchema)
            .array()
            .describe('An array of customer objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Customers: t.procedure
    .input(EntityCustomerSchema)
    .output(CustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(type({ customerId: CustomerTokenSchema, 'testmode?': 'boolean' }))
    .output(CustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(type({ customerId: CustomerTokenSchema, 'testmode?': TestmodeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomersCustomerId: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        body: type(EntityCustomerSchema).and(type({ 'testmode?': TestmodePatchSchema })),
      }),
    )
    .output(CustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdPayments: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        'from?': PaymentTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'profileId?': ProfileTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'payments?': type(ListPaymentResponseSchema)
            .array()
            .describe('An array of payment objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdPayments: t.procedure
    .input(type({ customerId: CustomerTokenSchema, body: PaymentRequestSchema }))
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdMandates: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        'from?': MandateTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'scopes?': type(MandateScopesSchema).array(),
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          mandates: type(ListMandateResponseSchema)
            .array()
            .describe('An array of mandate objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdMandates: t.procedure
    .input(type({ customerId: CustomerTokenSchema, body: MandateRequestSchema }))
    .output(MandateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdMandatesMandateId: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        mandateId: MandateTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(MandateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdMandatesMandateId: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        mandateId: MandateTokenSchema,
        'testmode?': TestmodeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptions: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        'from?': SubscriptionTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'subscriptions?': type(ListSubscriptionResponseSchema)
            .array()
            .describe('An array of subscription objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdSubscriptions: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        'resource?': type('string').describe(
          'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
        ),
        'id?': SubscriptionTokenSchema.describe(
          'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
        ),
        'mode?': ModeSchema,
        'status?': SubscriptionStatusSchema,
        'amount?': AmountSchema.describe(
          'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
        ),
        'times?': type('number.integer | null').describe(
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
        ),
        'timesRemaining?': type('number.integer | null').describe(
          'Number of payments left for the subscription.',
        ),
        'interval?': type('string')
          .and(/^\d+ (days?|weeks?|months?)$/)
          .describe(
            'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
          ),
        'startDate?': type('string').describe(
          'The start date of the subscription in `YYYY-MM-DD` format.',
        ),
        'nextPaymentDate?': type('string | null').describe(
          'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
        ),
        'description?': type('string').describe(
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
        ),
        'method?': SubscriptionMethodSchema,
        'applicationFee?': type({ amount: AmountSchema, description: 'string' }).describe(
          'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
        ),
        'metadata?': MetadataSchema.describe(
          'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
        ),
        'webhookUrl?': type('string | null').describe(
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
        ),
        'mandateId?': type(MandateTokenSchema)
          .or('null')
          .describe('The mandate used for this subscription, if any.'),
        'createdAt?': CreatedAtSchema,
        'canceledAt?': type('string | null').describe(
          "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
        ),
        'profileId?': ProfileTokenSchema.describe(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
        ),
        'testmode?': TestmodeCreateSchema,
        '_links?': type({
          self: UrlSchema,
          customer: UrlSchema.describe(
            'The API resource URL of the [customer](get-customer) this subscription was created for.',
          ),
          'mandate?': UrlNullableSchema.describe(
            'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
          ),
          profile: UrlSchema.describe(
            'The API resource URL of the [profile](get-profile) this subscription was created for.',
          ),
          'payments?': UrlNullableSchema.describe(
            'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
          ),
          documentation: UrlSchema,
        }).describe(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        'testmode?': TestmodeSchema,
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        'amount?': AmountSchema.describe(
          'Update the amount for future payments of this subscription.',
        ),
        'description?': type('string').describe(
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
        ),
        'interval?': type('string')
          .and(/^\d+ (days?|weeks?|months?)$/)
          .describe(
            'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
          ),
        'startDate?': type('string').describe(
          'The start date of the subscription in `YYYY-MM-DD` format.',
        ),
        'times?': type('number.integer').describe(
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
        ),
        'metadata?': MetadataSchema.describe(
          'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
        ),
        'webhookUrl?': type('string').describe(
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
        ),
        'mandateId?': MandateTokenSchema.describe(
          'The mandate used for this subscription, if any.',
        ),
        'testmode?': TestmodePatchSchema,
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Subscriptions: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'profileId?': 'string | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'subscriptions?': type(ListSubscriptionResponseSchema)
            .array()
            .describe('A list of subscription objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments: t.procedure
    .input(
      type({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        'from?': PaymentTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'profileId?': ProfileTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'payments?': type(ListPaymentResponseSchema)
            .array()
            .describe('An array of payment objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SalesInvoices: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        'count?': ListCountSchema,
        '_embedded?': type({
          'invoices?': type(ListSalesInvoiceResponseSchema)
            .array()
            .describe(
              'An array of sales invoice objects. For a complete reference of the sales invoice object, refer to\nthe [Get sales invoice endpoint](get-sales-invoice) documentation.',
            ),
        }),
        '_links?': ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SalesInvoices: t.procedure
    .input(SalesInvoiceRequestSchema)
    .output(SalesInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(type({ salesInvoiceId: SalesInvoiceTokenSchema, 'testmode?': 'boolean' }))
    .output(SalesInvoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(type({ salesInvoiceId: SalesInvoiceTokenSchema, 'testmode?': TestmodeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      type({
        salesInvoiceId: SalesInvoiceTokenSchema,
        body: type(UpdateValuesSalesInvoiceSchema).and(type({ 'testmode?': TestmodePatchSchema })),
      }),
    )
    .output(SalesInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccounts: t.procedure
    .input(
      type({
        'iban?': 'string',
        'from?': BusinessAccountTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'businessAccounts?': type(ListBusinessAccountResponseSchema)
            .array()
            .describe('An array of business account objects.'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsAccounts: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('The name of the business account, as shown to the account holder.'),
        currency: AccountCurrencySchema,
        'testmode?': OauthTestmodeCreateSchema,
      }),
    )
    .output(BusinessAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountId: t.procedure
    .input(type({ businessAccountId: BusinessAccountTokenSchema, 'testmode?': 'boolean' }))
    .output(BusinessAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactions: t.procedure
    .input(
      type({
        businessAccountId: BusinessAccountTokenSchema,
        'creditDebitIndicator?': CreditDebitIndicatorSchema,
        'processedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'processedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'from?': BusinessAccountTransactionTokenSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          'transactions?': type(TransactionResponseSchema)
            .array()
            .describe('An array of transaction objects.'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId: t.procedure
    .input(
      type({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(TransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsTransfers: t.procedure
    .input(TransferRequestSchema)
    .output(TransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsTransfersBusinessAccountsTransferId: t.procedure
    .input(
      type({
        businessAccountsTransferId: BusinessAccountTransferTokenSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(TransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsPayeeVerifications: t.procedure
    .input(VerificationOfPayeeRequestSchema)
    .output(VerificationOfPayeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsDraftTransfers: t.procedure
    .input(
      type({
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'status?': DraftTransferStatusSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          draft_transfers: type(DraftTransferResponseSchema)
            .array()
            .describe('An array of draft transfer objects.'),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsDraftTransfers: t.procedure
    .input(CreateDraftTransferRequestSchema)
    .output(DraftTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsDraftTransfersDraftTransferId: t.procedure
    .input(type({ draftTransferId: DraftTransferTokenSchema, 'testmode?': 'boolean' }))
    .output(DraftTransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BusinessAccountsDraftTransfersDraftTransferId: t.procedure
    .input(type({ draftTransferId: DraftTransferTokenSchema, 'testmode?': TestmodeSchema }))
    .output(DraftTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payouts: t.procedure
    .input(
      type({
        'balanceId?': type(type('string').and(/^bal_.+/)).or('null'),
        'from?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 250 | null',
        'sort?': SortingSchema,
        'testmode?': 'boolean',
      }),
    )
    .output(
      type({
        count: ListCountSchema,
        _embedded: type({
          payouts: type(ListEntityPayoutSchema)
            .array()
            .describe(
              'An array of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
            ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payouts: t.procedure
    .input(PayoutRequestSchema)
    .output(EntityPayoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PayoutsPayoutId: t.procedure
    .input(type({ payoutId: 'string', 'testmode?': 'boolean' }))
    .output(EntityPayoutResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PayoutsPayoutId: t.procedure
    .input(type({ payoutId: 'string', 'testmode?': 'boolean' }))
    .output(EntityPayoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
