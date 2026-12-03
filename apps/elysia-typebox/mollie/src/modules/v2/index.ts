import { Elysia, t } from 'elysia'
import {
  AccountCurrencySchema,
  AccountNumberFormatSchema,
  AddressSchema,
  AmountSchema,
  AmountNullableSchema,
  BalanceTransferCategorySchema,
  BalanceTransferPartyTypeSchema,
  BalanceTransferStatusSchema,
  BalanceTransferStatusReasonSchema,
  BillingAddressSchema,
  BusinessAccountTransactionTokenSchema,
  BusinessAccountTransferTokenSchema,
  CancelUrlSchema,
  CaptureModeSchema,
  CaptureStatusSchema,
  CaptureTokenSchema,
  ClientLinkRequestSchema,
  ConnectBalanceTransferTokenSchema,
  CreateDefenseRequestSchema,
  CreateDraftTransferRequestSchema,
  CreateReportRequestSchema,
  CreatedAtSchema,
  CreditDebitIndicatorSchema,
  CreditorBankAccountSchema,
  CustomerTokenSchema,
  DeleteValuesSalesInvoiceSchema,
  DescriptionSchema,
  DraftTransferPartySchema,
  DraftTransferStatusSchema,
  DraftTransferStatusReasonSchema,
  DraftTransferStatusReasonCodeResponseSchema,
  DraftTransferTokenSchema,
  DueDateSchema,
  EntityBalanceTransferSchema,
  EntityBalanceTransferPartySchema,
  EntityCaptureSchema,
  EntityClientLinkSchema,
  EntityCustomerSchema,
  EntityDraftTransferSchema,
  EntityMandateSchema,
  EntityPaymentSchema,
  EntityPaymentRouteSchema,
  EntityPayoutSchema,
  EntityProfileSchema,
  EntityRefundSchema,
  EntitySalesInvoiceSchema,
  EntitySessionSchema,
  EntityTransferSchema,
  EvidenceTypeSchema,
  ExtraParameterParametersSchema,
  IssuerSchema,
  LineCategoriesSchema,
  LocaleSchema,
  Locale2Schema,
  LocaleResponseSchema,
  MandateDetailsCardLabelSchema,
  MandateMethodSchema,
  MandateRequestSchema,
  MandateScopesSchema,
  MandateStatusSchema,
  MandateTokenSchema,
  MetadataSchema,
  MethodSchema,
  MethodRequestSchema,
  ModeSchema,
  OauthTestmodeSchema,
  OauthTestmodeCreateSchema,
  OnboardingVatRegulationSchema,
  OrderTokenSchema,
  OrganizationTokenSchema,
  PaymentAddressSchema,
  PaymentDetailsSchema,
  PaymentDetailsCardAuditionResponseSchema,
  PaymentDetailsCardFundingResponseSchema,
  PaymentDetailsCardLabelResponseSchema,
  PaymentDetailsCardSecurityResponseSchema,
  PaymentDetailsFailureReasonResponseSchema,
  PaymentDetailsFeeRegionResponseSchema,
  PaymentDetailsSellerProtectionResponseSchema,
  PaymentDetailsWalletResponseSchema,
  PaymentLineItemSchema,
  PaymentLineTypeSchema,
  PaymentLineTypeResponseSchema,
  PaymentLinkMethodSchema,
  PaymentLinkMethodsSchema,
  PaymentLinkSequenceTypeSchema,
  PaymentRequestSchema,
  PaymentStatusSchema,
  PaymentLinkTokenSchema,
  PaymentTokenSchema,
  PayoutRequestSchema,
  PayoutStatusSchema,
  PayoutStatusReasonSchema,
  PayoutStatusReasonCodeSchema,
  ProfileRequestSchema,
  ProfileReviewStatusSchema,
  ProfileStatusSchema,
  ProfileIdSchema,
  ProfileTokenSchema,
  RecurringLineItemSchema,
  RedirectUrlSchema,
  RefundExternalReferenceTypeSchema,
  RefundRequestSchema,
  RefundRoutingReversalsSourceTypeSchema,
  RefundStatusSchema,
  RefundTokenSchema,
  ReportTypeSchema,
  ResolutionTypeSchema,
  RestrictPaymentMethodsToCountrySchema,
  RouteCreateRequestSchema,
  RouteDestinationTypeSchema,
  RouteTokenSchema,
  SalesInvoiceDiscountSchema,
  SalesInvoiceDiscountTypeSchema,
  SalesInvoiceEInvoiceStatusSchema,
  SalesInvoiceEmailDetailsSchema,
  SalesInvoiceLineItemSchema,
  SalesInvoicePaymentDetailsSchema,
  SalesInvoicePaymentDetailsSourceSchema,
  SalesInvoicePaymentTermSchema,
  SalesInvoiceRecipientSchema,
  SalesInvoiceRecipientLocaleSchema,
  SalesInvoiceRecipientTypeSchema,
  SalesInvoiceRequestSchema,
  SalesInvoiceStatusSchema,
  SalesInvoiceStatusUpdateSchema,
  SalesInvoiceVatModeSchema,
  SalesInvoiceVatSchemeSchema,
  SalesInvoiceTokenSchema,
  SequenceTypeSchema,
  SessionLineItemSchema,
  SessionRequestSchema,
  SessionRequiredCustomerDetailsSchema,
  SessionSequenceTypeSchema,
  SessionStatusSchema,
  SessionTokenSchema,
  SettlementTokenSchema,
  ShipmentTokenSchema,
  ShippingAddressSchema,
  StatusHistoryEntrySchema,
  StatusReasonSchema,
  StatusReason2Schema,
  StatusReasonCardSchemeResponseSchema,
  StatusReasonCodeResponseSchema,
  StatusReasonMerchantResponseSchema,
  StatusReasonTerminalResponseSchema,
  StatusReasonVoucherResponseSchema,
  SubscriptionMethodSchema,
  SubscriptionRequestSchema,
  SubscriptionStatusSchema,
  SubscriptionTokenSchema,
  TestmodeSchema,
  TestmodeCreateSchema,
  TestmodePatchSchema,
  TransferPartySchema,
  TransferRequestSchema,
  TransferSchemeSchema,
  TransferSchemeTypeSchema,
  TransferStatusSchema,
  UnmatchedCreditTransferMatchRequestSchema,
  UpdateValuesSalesInvoiceSchema,
  UrlSchema,
  UrlNullableSchema,
  VerificationOfPayeeRequestSchema,
  WebhookEventTypesSchema,
  WebhookUrlSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AccountCurrency: AccountCurrencySchema,
    AccountNumberFormat: AccountNumberFormatSchema,
    Address: AddressSchema,
    Amount: AmountSchema,
    AmountNullable: AmountNullableSchema,
    BalanceTransferCategory: BalanceTransferCategorySchema,
    BalanceTransferPartyType: BalanceTransferPartyTypeSchema,
    BalanceTransferStatus: BalanceTransferStatusSchema,
    BalanceTransferStatusReason: BalanceTransferStatusReasonSchema,
    BillingAddress: BillingAddressSchema,
    BusinessAccountTransactionToken: BusinessAccountTransactionTokenSchema,
    BusinessAccountTransferToken: BusinessAccountTransferTokenSchema,
    CancelUrl: CancelUrlSchema,
    CaptureMode: CaptureModeSchema,
    CaptureStatus: CaptureStatusSchema,
    CaptureToken: CaptureTokenSchema,
    ClientLinkRequest: ClientLinkRequestSchema,
    ConnectBalanceTransferToken: ConnectBalanceTransferTokenSchema,
    CreateDefenseRequest: CreateDefenseRequestSchema,
    CreateDraftTransferRequest: CreateDraftTransferRequestSchema,
    CreateReportRequest: CreateReportRequestSchema,
    CreatedAt: CreatedAtSchema,
    CreditDebitIndicator: CreditDebitIndicatorSchema,
    CreditorBankAccount: CreditorBankAccountSchema,
    CustomerToken: CustomerTokenSchema,
    DeleteValuesSalesInvoice: DeleteValuesSalesInvoiceSchema,
    Description: DescriptionSchema,
    DraftTransferParty: DraftTransferPartySchema,
    DraftTransferStatus: DraftTransferStatusSchema,
    DraftTransferStatusReason: DraftTransferStatusReasonSchema,
    DraftTransferStatusReasonCodeResponse: DraftTransferStatusReasonCodeResponseSchema,
    DraftTransferToken: DraftTransferTokenSchema,
    DueDate: DueDateSchema,
    EntityBalanceTransfer: EntityBalanceTransferSchema,
    EntityBalanceTransferParty: EntityBalanceTransferPartySchema,
    EntityCapture: EntityCaptureSchema,
    EntityClientLink: EntityClientLinkSchema,
    EntityCustomer: EntityCustomerSchema,
    EntityDraftTransfer: EntityDraftTransferSchema,
    EntityMandate: EntityMandateSchema,
    EntityPayment: EntityPaymentSchema,
    EntityPaymentRoute: EntityPaymentRouteSchema,
    EntityPayout: EntityPayoutSchema,
    EntityProfile: EntityProfileSchema,
    EntityRefund: EntityRefundSchema,
    EntitySalesInvoice: EntitySalesInvoiceSchema,
    EntitySession: EntitySessionSchema,
    EntityTransfer: EntityTransferSchema,
    EvidenceType: EvidenceTypeSchema,
    ExtraParameterParameters: ExtraParameterParametersSchema,
    Issuer: IssuerSchema,
    LineCategories: LineCategoriesSchema,
    Locale: LocaleSchema,
    Locale2: Locale2Schema,
    LocaleResponse: LocaleResponseSchema,
    MandateDetailsCardLabel: MandateDetailsCardLabelSchema,
    MandateMethod: MandateMethodSchema,
    MandateRequest: MandateRequestSchema,
    MandateScopes: MandateScopesSchema,
    MandateStatus: MandateStatusSchema,
    MandateToken: MandateTokenSchema,
    Metadata: MetadataSchema,
    Method: MethodSchema,
    MethodRequest: MethodRequestSchema,
    Mode: ModeSchema,
    OauthTestmode: OauthTestmodeSchema,
    OauthTestmodeCreate: OauthTestmodeCreateSchema,
    OnboardingVatRegulation: OnboardingVatRegulationSchema,
    OrderToken: OrderTokenSchema,
    OrganizationToken: OrganizationTokenSchema,
    PaymentAddress: PaymentAddressSchema,
    PaymentDetails: PaymentDetailsSchema,
    PaymentDetailsCardAuditionResponse: PaymentDetailsCardAuditionResponseSchema,
    PaymentDetailsCardFundingResponse: PaymentDetailsCardFundingResponseSchema,
    PaymentDetailsCardLabelResponse: PaymentDetailsCardLabelResponseSchema,
    PaymentDetailsCardSecurityResponse: PaymentDetailsCardSecurityResponseSchema,
    PaymentDetailsFailureReasonResponse: PaymentDetailsFailureReasonResponseSchema,
    PaymentDetailsFeeRegionResponse: PaymentDetailsFeeRegionResponseSchema,
    PaymentDetailsSellerProtectionResponse: PaymentDetailsSellerProtectionResponseSchema,
    PaymentDetailsWalletResponse: PaymentDetailsWalletResponseSchema,
    PaymentLineItem: PaymentLineItemSchema,
    PaymentLineType: PaymentLineTypeSchema,
    PaymentLineTypeResponse: PaymentLineTypeResponseSchema,
    PaymentLinkMethod: PaymentLinkMethodSchema,
    PaymentLinkMethods: PaymentLinkMethodsSchema,
    PaymentLinkSequenceType: PaymentLinkSequenceTypeSchema,
    PaymentRequest: PaymentRequestSchema,
    PaymentStatus: PaymentStatusSchema,
    PaymentLinkToken: PaymentLinkTokenSchema,
    PaymentToken: PaymentTokenSchema,
    PayoutRequest: PayoutRequestSchema,
    PayoutStatus: PayoutStatusSchema,
    PayoutStatusReason: PayoutStatusReasonSchema,
    PayoutStatusReasonCode: PayoutStatusReasonCodeSchema,
    ProfileRequest: ProfileRequestSchema,
    ProfileReviewStatus: ProfileReviewStatusSchema,
    ProfileStatus: ProfileStatusSchema,
    ProfileId: ProfileIdSchema,
    ProfileToken: ProfileTokenSchema,
    RecurringLineItem: RecurringLineItemSchema,
    RedirectUrl: RedirectUrlSchema,
    RefundExternalReferenceType: RefundExternalReferenceTypeSchema,
    RefundRequest: RefundRequestSchema,
    RefundRoutingReversalsSourceType: RefundRoutingReversalsSourceTypeSchema,
    RefundStatus: RefundStatusSchema,
    RefundToken: RefundTokenSchema,
    ReportType: ReportTypeSchema,
    ResolutionType: ResolutionTypeSchema,
    RestrictPaymentMethodsToCountry: RestrictPaymentMethodsToCountrySchema,
    RouteCreateRequest: RouteCreateRequestSchema,
    RouteDestinationType: RouteDestinationTypeSchema,
    RouteToken: RouteTokenSchema,
    SalesInvoiceDiscount: SalesInvoiceDiscountSchema,
    SalesInvoiceDiscountType: SalesInvoiceDiscountTypeSchema,
    SalesInvoiceEInvoiceStatus: SalesInvoiceEInvoiceStatusSchema,
    SalesInvoiceEmailDetails: SalesInvoiceEmailDetailsSchema,
    SalesInvoiceLineItem: SalesInvoiceLineItemSchema,
    SalesInvoicePaymentDetails: SalesInvoicePaymentDetailsSchema,
    SalesInvoicePaymentDetailsSource: SalesInvoicePaymentDetailsSourceSchema,
    SalesInvoicePaymentTerm: SalesInvoicePaymentTermSchema,
    SalesInvoiceRecipient: SalesInvoiceRecipientSchema,
    SalesInvoiceRecipientLocale: SalesInvoiceRecipientLocaleSchema,
    SalesInvoiceRecipientType: SalesInvoiceRecipientTypeSchema,
    SalesInvoiceRequest: SalesInvoiceRequestSchema,
    SalesInvoiceStatus: SalesInvoiceStatusSchema,
    SalesInvoiceStatusUpdate: SalesInvoiceStatusUpdateSchema,
    SalesInvoiceVatMode: SalesInvoiceVatModeSchema,
    SalesInvoiceVatScheme: SalesInvoiceVatSchemeSchema,
    SalesInvoiceToken: SalesInvoiceTokenSchema,
    SequenceType: SequenceTypeSchema,
    SessionLineItem: SessionLineItemSchema,
    SessionRequest: SessionRequestSchema,
    SessionRequiredCustomerDetails: SessionRequiredCustomerDetailsSchema,
    SessionSequenceType: SessionSequenceTypeSchema,
    SessionStatus: SessionStatusSchema,
    SessionToken: SessionTokenSchema,
    SettlementToken: SettlementTokenSchema,
    ShipmentToken: ShipmentTokenSchema,
    ShippingAddress: ShippingAddressSchema,
    StatusHistoryEntry: StatusHistoryEntrySchema,
    StatusReason: StatusReasonSchema,
    StatusReason2: StatusReason2Schema,
    StatusReasonCardSchemeResponse: StatusReasonCardSchemeResponseSchema,
    StatusReasonCodeResponse: StatusReasonCodeResponseSchema,
    StatusReasonMerchantResponse: StatusReasonMerchantResponseSchema,
    StatusReasonTerminalResponse: StatusReasonTerminalResponseSchema,
    StatusReasonVoucherResponse: StatusReasonVoucherResponseSchema,
    SubscriptionMethod: SubscriptionMethodSchema,
    SubscriptionRequest: SubscriptionRequestSchema,
    SubscriptionStatus: SubscriptionStatusSchema,
    SubscriptionToken: SubscriptionTokenSchema,
    Testmode: TestmodeSchema,
    TestmodeCreate: TestmodeCreateSchema,
    TestmodePatch: TestmodePatchSchema,
    TransferParty: TransferPartySchema,
    TransferRequest: TransferRequestSchema,
    TransferScheme: TransferSchemeSchema,
    TransferSchemeType: TransferSchemeTypeSchema,
    TransferStatus: TransferStatusSchema,
    UnmatchedCreditTransferMatchRequest: UnmatchedCreditTransferMatchRequestSchema,
    UpdateValuesSalesInvoice: UpdateValuesSalesInvoiceSchema,
    Url: UrlSchema,
    UrlNullable: UrlNullableSchema,
    VerificationOfPayeeRequest: VerificationOfPayeeRequestSchema,
    WebhookEventTypes: WebhookEventTypesSchema,
    WebhookUrl: WebhookUrlSchema,
  })
  .get('/v2/balances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listBalancesQuery,
    headers: V2Model.listBalancesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Balances API'],
      summary: 'List balances',
      description:
        "Retrieve a list of the organization's balances, including the primary balance.\n\nThe results are paginated.",
      operationId: 'list-balances',
      security: [{ advancedAccessToken: ['balances.read'] }, { oAuth: ['balances.read'] }],
    },
  })
  .get('/v2/balances/:balanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getBalanceParams,
    query: V2Model.getBalanceQuery,
    headers: V2Model.getBalanceHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Balances API'],
      summary: 'Get balance',
      description:
        'When processing payments with Mollie, we put all pending funds — usually\nminus Mollie fees — on a balance. Once you have linked a bank account to your Mollie account, we can pay out your\nbalance towards this bank account.\n\nWith the Balances API you can retrieve your current balance. The response\nincludes two amounts:\n\n* The *pending amount*. These are payments that have been marked as `paid`,\nbut are not yet available on your balance.\n* The *available amount*. This is the amount that you can get paid out to\nyour bank account, or use for refunds.\n\nWith instant payment methods like iDEAL, payments are moved to the available\nbalance instantly. With slower payment methods, like credit card for example, it can take a few days before the\nfunds are available on your balance. These funds will be shown under the *pending amount* in the meanwhile.',
      operationId: 'get-balance',
      security: [{ advancedAccessToken: ['balances.read'] }, { oAuth: ['balances.read'] }],
    },
  })
  .get('/v2/balances/primary', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.getPrimaryBalanceHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Balances API'],
      summary: 'Get primary balance',
      description:
        "Retrieve the primary balance. This is the balance of your account's primary\ncurrency, where all payments are settled to by default.\n\nThis endpoint is a convenient alias of the [Get balance](get-balance)\nendpoint.",
      operationId: 'get-primary-balance',
      security: [{ advancedAccessToken: ['balances.read'] }, { oAuth: ['balances.read'] }],
    },
  })
  .get('/v2/balances/:balanceId/report', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getBalanceReportParams,
    query: V2Model.getBalanceReportQuery,
    headers: V2Model.getBalanceReportHeaders,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Balances API'],
      summary: 'Get balance report',
      description:
        "Retrieve a summarized report for all transactions on a given balance within a given timeframe.\n\nThe API also provides a detailed report on all 'prepayments' for Mollie fees that were deducted from your balance\nduring the reported period, ahead of your Mollie invoice.\n\nThe alias `primary` can be used instead of the balance ID to refer to the\norganization's primary balance.",
      operationId: 'get-balance-report',
      security: [
        { advancedAccessToken: ['balance-reports.read'] },
        { oAuth: ['balance-reports.read'] },
      ],
    },
  })
  .get('/v2/balances/:balanceId/transactions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listBalanceTransactionsParams,
    query: V2Model.listBalanceTransactionsQuery,
    headers: V2Model.listBalanceTransactionsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Balances API'],
      summary: 'List balance transactions',
      description:
        "Retrieve a list of all balance transactions. Transactions include for\nexample payments, refunds, chargebacks, and settlements.\n\nFor an aggregated report of these balance transactions, refer to the [Get\nbalance report](get-balance-report) endpoint.\n\nThe alias `primary` can be used instead of the balance ID to refer to the\norganization's primary balance.\n\nThe results are paginated.",
      operationId: 'list-balance-transactions',
      security: [{ advancedAccessToken: ['balances.read'] }, { oAuth: ['balances.read'] }],
    },
  })
  .post('/v2/reports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createReportHeaders,
    body: 'CreateReportRequest',
    response: { 202: t.Void(), 400: t.Void(), 403: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Reports API'],
      summary: 'Create report',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change. To\n> join the beta program, reach out to [partners@mollie.com](mailto:partners@mollie.com).\n\nCreate a report. Mollie generates it in the background, so you get a `pending` status back right away.\n\nPoll [Get report](get-report) to check on progress, and grab a download link once it's ready.\n\nCreating a report with the exact same parameters while one is already pending or completed doesn't create\na new one. You get the existing report back instead, whatever status it currently has.",
      operationId: 'create-report',
      security: [{ advancedAccessToken: ['reports.write'] }],
    },
  })
  .get('/v2/reports/:reportId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getReportParams,
    headers: V2Model.getReportHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Reports API'],
      summary: 'Get report',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change. To\n> join the beta program, reach out to [partners@mollie.com](mailto:partners@mollie.com).\n\nRetrieve a single report by its ID. Poll this to check on a report you created, and to grab a download\nlink once it's ready.\n\nThe download link is pre-signed and freshly generated on every call, and expires 15 minutes after you get\nit. If it expires before you download the file, just call this endpoint again for a new one. Expiry of\nthe link doesn't affect the report itself.",
      operationId: 'get-report',
      security: [{ advancedAccessToken: ['reports.read'] }],
    },
  })
  .get('/v2/settlements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listSettlementsQuery,
    headers: V2Model.listSettlementsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Settlements API'],
      summary: 'List settlements',
      description: 'Retrieve a list of all your settlements.\n\nThe results are paginated.',
      operationId: 'list-settlements',
      security: [{ advancedAccessToken: ['settlements.read'] }, { oAuth: ['settlements.read'] }],
    },
  })
  .get('/v2/settlements/:settlementId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSettlementParams,
    headers: V2Model.getSettlementHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Settlements API'],
      summary: 'Get settlement',
      description:
        'Retrieve a single settlement by its ID.\n\nTo lookup settlements by their bank reference, replace the ID in the URL by\na reference. For example: `1234567.2404.03`.\n\nA settlement represents a transfer of your balance funds to your external bank account.\n\nSettlements will typically include a report that details what balance transactions have taken place between this\nsettlement and the previous one.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.',
      operationId: 'get-settlement',
      security: [{ advancedAccessToken: ['settlements.read'] }, { oAuth: ['settlements.read'] }],
    },
  })
  .get('/v2/settlements/open', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.getOpenSettlementHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Settlements API'],
      summary: 'Get open settlement',
      description:
        "Retrieve the details of the open balance of the organization. This will return a settlement object representing your\norganization's balance.\n\nFor a complete reference of the settlement object, refer to the [Get settlement endpoint](get-settlement)\ndocumentation.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.",
      operationId: 'get-open-settlement',
      security: [{ advancedAccessToken: ['settlements.read'] }, { oAuth: ['settlements.read'] }],
    },
  })
  .get('/v2/settlements/next', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.getNextSettlementHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Settlements API'],
      summary: 'Get next settlement',
      description:
        'Retrieve the details of the current settlement, that has not yet been paid out.\n\nFor a complete reference of the settlement object, refer to the [Get settlement endpoint](get-settlement)\ndocumentation.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.',
      operationId: 'get-next-settlement',
      security: [{ advancedAccessToken: ['settlements.read'] }, { oAuth: ['settlements.read'] }],
    },
  })
  .get('/v2/settlements/:settlementId/payments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listSettlementPaymentsParams,
    query: V2Model.listSettlementPaymentsQuery,
    headers: V2Model.listSettlementPaymentsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Settlements API'],
      summary: 'List settlement payments',
      description:
        'Retrieve all payments included in the given settlement.\n\nThe response is in the same format as the response of the [List payments endpoint](list-payments).\n\nFor capture-based payment methods such as Klarna, the payments are not listed here. Refer to the\n[List captures endpoint](list-captures) endpoint instead.',
      operationId: 'list-settlement-payments',
      security: [
        { advancedAccessToken: ['settlements.read', 'payments.read'] },
        { oAuth: ['settlements.read', 'payments.read'] },
      ],
    },
  })
  .get('/v2/settlements/:settlementId/captures', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listSettlementCapturesParams,
    query: V2Model.listSettlementCapturesQuery,
    headers: V2Model.listSettlementCapturesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Settlements API'],
      summary: 'List settlement captures',
      description:
        'Retrieve all captures included in the given settlement.\n\nThe response is in the same format as the response of the [List captures endpoint](list-captures).',
      operationId: 'list-settlement-captures',
      security: [
        { advancedAccessToken: ['settlements.read', 'payments.read'] },
        { oAuth: ['settlements.read', 'payments.read'] },
      ],
    },
  })
  .get('/v2/settlements/:settlementId/refunds', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listSettlementRefundsParams,
    query: V2Model.listSettlementRefundsQuery,
    headers: V2Model.listSettlementRefundsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Settlements API'],
      summary: 'List settlement refunds',
      description:
        "Retrieve all refunds 'deducted' from the given settlement.\n\nThe response is in the same format as the response of the [List refunds endpoint](list-refunds).",
      operationId: 'list-settlement-refunds',
      security: [
        { advancedAccessToken: ['settlements.read', 'refunds.read'] },
        { oAuth: ['settlements.read', 'refunds.read'] },
      ],
    },
  })
  .get('/v2/settlements/:settlementId/chargebacks', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listSettlementChargebacksParams,
    query: V2Model.listSettlementChargebacksQuery,
    headers: V2Model.listSettlementChargebacksHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Settlements API'],
      summary: 'List settlement chargebacks',
      description:
        "Retrieve all chargebacks 'deducted' from the given settlement.\n\nThe response is in the same format as the response of the [List chargebacks endpoint](list-chargebacks).",
      operationId: 'list-settlement-chargebacks',
      security: [
        { advancedAccessToken: ['settlements.read', 'payments.read'] },
        { oAuth: ['settlements.read', 'payments.read'] },
      ],
    },
  })
  .get('/v2/invoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listInvoicesQuery,
    headers: V2Model.listInvoicesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Invoices API'],
      summary: 'List invoices',
      description:
        'Retrieve a list of all your invoices, optionally filtered by year or by\ninvoice reference.\n\nThe results are paginated.',
      operationId: 'list-invoices',
      security: [{ advancedAccessToken: ['invoices.read'] }, { oAuth: ['invoices.read'] }],
    },
  })
  .get('/v2/invoices/:invoiceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getInvoiceParams,
    headers: V2Model.getInvoiceHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Invoices API'],
      summary: 'Get invoice',
      description:
        'Retrieve a single invoice by its ID.\n\nIf you want to retrieve the details of an invoice by its invoice number,\ncall the [List invoices](list-invoices) endpoint with the `reference` parameter.',
      operationId: 'get-invoice',
      security: [{ advancedAccessToken: ['invoices.read'] }, { oAuth: ['invoices.read'] }],
    },
  })
  .get('/v2/permissions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.listPermissionsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Permissions API'],
      summary: 'List permissions',
      description:
        'Retrieve a list of all permissions available to the current access token.\n\nThe results are **not** paginated.',
      operationId: 'list-permissions',
      security: [{ advancedAccessToken: [] }, { oAuth: [] }],
    },
  })
  .get('/v2/permissions/:permissionId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPermissionParams,
    query: V2Model.getPermissionQuery,
    headers: V2Model.getPermissionHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Permissions API'],
      summary: 'Get permission',
      description:
        'Retrieve a single permission by its ID, and see if the permission is granted to the current access token.',
      operationId: 'get-permission',
      security: [{ advancedAccessToken: [] }, { oAuth: [] }],
    },
  })
  .get('/v2/organizations/:organizationId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getOrganizationParams,
    query: V2Model.getOrganizationQuery,
    headers: V2Model.getOrganizationHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Organizations API'],
      summary: 'Get organization',
      description:
        "Retrieve a single organization by its ID.\n\nYou can normally only retrieve the currently authenticated organization with this endpoint. This is primarily useful\nfor OAuth apps. See also [Get current organization](get-current-organization).\n\nIf you have a *partner account*', you can retrieve organization details of connected organizations.",
      operationId: 'get-organization',
      security: [
        { advancedAccessToken: ['organizations.read'] },
        { oAuth: ['organizations.read'] },
      ],
    },
  })
  .get('/v2/organizations/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.getCurrentOrganizationHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Organizations API'],
      summary: 'Get current organization',
      description:
        'Retrieve the currently authenticated organization. A convenient alias of the [Get organization](get-organization)\nendpoint.\n\nFor a complete reference of the organization object, refer to the [Get organization](get-organization) endpoint\ndocumentation.',
      operationId: 'get-current-organization',
      security: [
        { advancedAccessToken: ['organizations.read'] },
        { oAuth: ['organizations.read'] },
      ],
    },
  })
  .get('/v2/organizations/me/partner', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.getPartnerStatusHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Organizations API'],
      summary: 'Get partner status',
      description:
        'Retrieve partnership details about the currently authenticated organization. Only relevant for so-called *partner\naccounts*.',
      operationId: 'get-partner-status',
      security: [
        { advancedAccessToken: ['organizations.read'] },
        { oAuth: ['organizations.read'] },
      ],
    },
  })
  .get('/v2/profiles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listProfilesQuery,
    headers: V2Model.listProfilesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Profiles API'],
      summary: 'List profiles',
      description: 'Retrieve a list of all of your profiles.\n\nThe results are paginated.',
      operationId: 'list-profiles',
      security: [{ advancedAccessToken: ['profiles.read'] }, { oAuth: ['profiles.read'] }],
    },
  })
  .post('/v2/profiles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createProfileHeaders,
    body: 'ProfileRequest',
    response: { 201: t.Void(), 403: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Profiles API'],
      summary: 'Create profile',
      description:
        'Create a profile to process payments on.\n\nProfiles are required for payment processing. Normally they are created via the Mollie dashboard. Alternatively, you\ncan use this endpoint to automate profile creation.',
      operationId: 'create-profile',
      security: [{ advancedAccessToken: ['profiles.write'] }, { oAuth: ['profiles.write'] }],
    },
  })
  .get('/v2/profiles/:profileId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getProfileParams,
    query: V2Model.getProfileQuery,
    headers: V2Model.getProfileHeaders,
    response: { 200: t.Void(), 404: t.Void(), 410: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Profiles API'],
      summary: 'Get profile',
      description: 'Retrieve a single profile by its ID.',
      operationId: 'get-profile',
      security: [{ advancedAccessToken: ['profiles.read'] }, { oAuth: ['profiles.read'] }],
    },
  })
  .delete('/v2/profiles/:profileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteProfileParams,
    headers: V2Model.deleteProfileHeaders,
    response: { 204: t.Void(), 404: t.Void(), 410: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Profiles API'],
      summary: 'Delete profile',
      description:
        'Delete a profile. A deleted profile and its related credentials can no longer be used for accepting payments.',
      operationId: 'delete-profile',
      security: [{ advancedAccessToken: ['profiles.write'] }, { oAuth: ['profiles.write'] }],
    },
  })
  .patch('/v2/profiles/:profileId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateProfileParams,
    headers: V2Model.updateProfileHeaders,
    body: V2Model.updateProfileBody,
    response: {
      200: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Profiles API'],
      summary: 'Update profile',
      description:
        'Update an existing profile.\n\nProfiles are required for payment processing. Normally they are created and updated via the Mollie dashboard.\nAlternatively, you can use this endpoint to automate profile management.',
      operationId: 'update-profile',
      security: [{ advancedAccessToken: ['profiles.write'] }, { oAuth: ['profiles.write'] }],
    },
  })
  .get('/v2/profiles/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.getCurrentProfileHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Profiles API'],
      summary: 'Get current profile',
      description:
        'Retrieve the currently authenticated profile. A convenient alias of the [Get profile](get-profile)\nendpoint.\n\nFor a complete reference of the profile object, refer to the [Get profile](get-profile) endpoint\ndocumentation.',
      operationId: 'get-current-profile',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v2/onboarding/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.getOnboardingStatusHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Onboarding API'],
      summary: 'Get onboarding status',
      description: 'Retrieve the onboarding status of the currently authenticated organization.',
      operationId: 'get-onboarding-status',
      security: [{ advancedAccessToken: ['onboarding.read'] }, { oAuth: ['onboarding.read'] }],
    },
  })
  .post('/v2/onboarding/me', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.submitOnboardingDataHeaders,
    body: V2Model.submitOnboardingDataBody,
    response: { 204: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Onboarding API'],
      summary: 'Submit onboarding data',
      description:
        "**⚠️ We no longer recommend implementing this endpoint. Please refer to the Client Links API instead to kick off the\nonboarding process for your merchants.**\n\nSubmit data that will be prefilled in the merchant's onboarding. The data you submit will only be processed when the\nonboarding status is `needs-data`.  \nInformation that the merchant has entered in their dashboard will not be overwritten.",
      operationId: 'submit-onboarding-data',
      security: [{ advancedAccessToken: ['onboarding.write'] }, { oAuth: ['onboarding.write'] }],
    },
  })
  .get('/v2/capabilities', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.listCapabilitiesHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Capabilities API'],
      summary: 'List capabilities',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieve a list of capabilities for an organization.\n\nThis API provides detailed insights into the specific requirements and status of each client's onboarding journey.\n\nCapabilities are at the organization level, indicating if the organization can perform a given capability.\nCapabilities may have requirements, which provide more information on what is needed to use this capability. \nRequirements may have a due date, which indicates the date by which the requirement should be fulfilled. \nIf a requirement is past due, the capability is disabled until the requirement is fulfilled.\n\nFor payments, regardless them being at the profile level, the capability is listed at the organization level.\nThis means that if at least one of the clients's profiles can receive payments,\nthe payments capability is enabled, communicating that the organization can indeed receive payments.",
      operationId: 'list-capabilities',
      security: [{ advancedAccessToken: ['onboarding.read'] }, { oAuth: ['onboarding.read'] }],
    },
  })
  .get('/v2/clients', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listClientsQuery,
    headers: V2Model.listClientsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Clients API'],
      summary: 'List clients',
      description:
        'Retrieve a list of all clients linked to your account.\n\nThe results are paginated.',
      operationId: 'list-clients',
      security: [{ advancedAccessToken: ['clients.read'] }],
    },
  })
  .get('/v2/clients/:organizationId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getClientParams,
    query: V2Model.getClientQuery,
    headers: V2Model.getClientHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Clients API'],
      summary: 'Get client',
      description: 'Retrieve a single client by its ID.',
      operationId: 'get-client',
      security: [{ advancedAccessToken: ['clients.read'] }],
    },
  })
  .post('/v2/client-links', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createClientLinkHeaders,
    body: 'ClientLinkRequest',
    response: { 201: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Client Links API'],
      summary: 'Create client link',
      description:
        "Link a new or existing organization to your OAuth application, in effect creating a new client. The response\ncontains a `clientLink` where you should redirect your customer to.\n\n## Redirecting the Customer\n\nThe `clientLink` URL behaves similarly to a standard OAuth authorization URL. Therefore, after receiving the\n`clientLink` URL in the API response, you need to **append the following query parameters** *before* redirecting\nthe customer:\n\n* `client_id` _string (required)_\n\n  The client ID you received when you registered your OAuth app. The ID starts with `app_`. For example:\n  `app_abc123qwerty`.\n\n* `state` _string (required)_\n\n  A random string **generated by your app** to prevent CSRF attacks. This will be reflected in the `state` query\n  parameter when the user returns to the `redirect_uri` after authorizing your app.\n\n* `scope` _string (required)_\n\n  A space-separated list of permissions ('scopes') your app requires. See the\n  [permissions list](https://docs.mollie.com/docs/permissions) for more information about the available\n  scopes.\n\n  We recommend at least : `onboarding.read onboarding.write`\n\n* `approval_prompt` _string_\n\n  Can be set to `force` to force showing the consent screen to the merchant, *even when it is not necessary*. If you\n  force an approval prompt and the user creates a new authorization, previously active authorizations will be\n  revoked.\n\n  Possible values: `auto` `force` (default: `auto`)\n\n### Example of a Complete Redirect URL\n\nAfter adding the above url parameter your URL will look something like this and you can redirect your client to this\npage:\n\n```\nhttps://my.mollie.com/dashboard/client-link/{id}?client_id={your_client_id}&state={unique_state}&scope=onboarding.read%20onboarding.write\n```\n\n## Error Handling\n\nError handling is also dealt with similar to the [Authorize](https://docs.mollie.com/reference/authorize) endpoint:\nthe customer is redirected back to your app's redirect URL with the `error` and `error_description` parameters added\nto the URL.\n\n> 🚧\n>\n> A client link must be used within 30 days of creation. After that period, it will expire and you will need to create a new client link.",
      operationId: 'create-client-link',
      security: [{ advancedAccessToken: ['clients.write'] }],
    },
  })
  .get('/v2/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listWebhooksQuery,
    headers: V2Model.listWebhooksHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Webhooks API'],
      summary: 'List all webhooks',
      description:
        'Returns a paginated list of your webhooks. If no webhook endpoints are available, the resulting array will be empty. This request should never throw an error.',
      operationId: 'list-webhooks',
      security: [{ advancedAccessToken: ['webhooks.read'] }, { oAuth: ['webhooks.read'] }],
    },
  })
  .post('/v2/webhooks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createWebhookHeaders,
    body: V2Model.createWebhookBody,
    response: { 201: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Webhooks API'],
      summary: 'Create a webhook',
      description:
        'A webhook must have a name, an url and a list of event types. You can also create webhooks in the webhooks settings section of the Dashboard.',
      operationId: 'create-webhook',
      security: [{ advancedAccessToken: ['webhooks.write'] }, { oAuth: ['webhooks.write'] }],
    },
  })
  .get('/v2/webhooks/:webhookId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getWebhookParams,
    query: V2Model.getWebhookQuery,
    headers: V2Model.getWebhookHeaders,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Webhooks API'],
      summary: 'Get a webhook',
      description: 'Retrieve a single webhook object by its ID.',
      operationId: 'get-webhook',
      security: [{ advancedAccessToken: ['webhooks.read'] }, { oAuth: ['webhooks.read'] }],
    },
  })
  .delete('/v2/webhooks/:webhookId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteWebhookParams,
    headers: V2Model.deleteWebhookHeaders,
    body: V2Model.deleteWebhookBody,
    response: { 204: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Webhooks API'],
      summary: 'Delete a webhook',
      description: 'Delete a single webhook object by its webhook ID.',
      operationId: 'delete-webhook',
      security: [{ advancedAccessToken: ['webhooks.write'] }, { oAuth: ['webhooks.write'] }],
    },
  })
  .patch('/v2/webhooks/:webhookId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateWebhookParams,
    headers: V2Model.updateWebhookHeaders,
    body: V2Model.updateWebhookBody,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Webhooks API'],
      summary: 'Update a webhook',
      description:
        'Updates the webhook. You may edit the name, url and the list of subscribed event types.',
      operationId: 'update-webhook',
      security: [{ advancedAccessToken: ['webhooks.write'] }, { oAuth: ['webhooks.write'] }],
    },
  })
  .post('/v2/webhooks/:webhookId/ping', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.testWebhookParams,
    headers: V2Model.testWebhookHeaders,
    body: V2Model.testWebhookBody,
    response: { 202: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Webhooks API'],
      summary: 'Test a webhook',
      description:
        'Sends a test event to the webhook to verify the endpoint is working as expected.',
      operationId: 'test-webhook',
      security: [{ advancedAccessToken: ['webhooks.write'] }, { oAuth: ['webhooks.write'] }],
    },
  })
  .get('/v2/events/:webhookEventId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getWebhookEventParams,
    query: V2Model.getWebhookEventQuery,
    headers: V2Model.getWebhookEventHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Webhook Events API'],
      summary: 'Get a Webhook Event',
      description: 'Retrieve a single webhook event object by its event ID.',
      operationId: 'get-webhook-event',
      security: [{ advancedAccessToken: ['events.read'] }, { oAuth: ['events.read'] }],
    },
  })
  .get('/v2/connect/balance-transfers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listConnectBalanceTransfersQuery,
    headers: V2Model.listConnectBalanceTransfersHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Balance Transfers API'],
      summary: 'List all Connect balance transfers',
      description:
        'Returns a paginated list of balance transfers associated with your organization. These may be a balance transfer that was received or sent from your balance, or a balance transfer that you initiated on behalf of your clients. If no balance transfers are available, the resulting array will be empty. This request should never throw an error.',
      operationId: 'list-connect-balance-transfers',
      security: [
        { advancedAccessToken: ['balance-transfers.read'] },
        { oAuth: ['balance-transfers.read'] },
      ],
    },
  })
  .post('/v2/connect/balance-transfers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createConnectBalanceTransferHeaders,
    body: 'EntityBalanceTransfer',
    response: { 201: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Balance Transfers API'],
      summary: 'Create a Connect balance transfer',
      description:
        "This API endpoint allows you to create a balance transfer from your organization's balance to a connected organization's balance, or vice versa.\nYou can also create a balance transfer between two connected organizations.\nTo create a balance transfer, you must be authenticated as the source organization, and the destination organization must be a connected organization\nthat has authorized the `balance-transfers.write` scope for your organization.",
      operationId: 'create-connect-balance-transfer',
      security: [
        { advancedAccessToken: ['balance-transfers.write'] },
        { oAuth: ['balance-transfers.write'] },
      ],
    },
  })
  .get('/v2/connect/balance-transfers/:balanceTransferId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getConnectBalanceTransferParams,
    query: V2Model.getConnectBalanceTransferQuery,
    headers: V2Model.getConnectBalanceTransferHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Balance Transfers API'],
      summary: 'Get a Connect balance transfer',
      description: 'Retrieve a single Connect balance transfer object by its ID.',
      operationId: 'get-connect-balance-transfer',
      security: [
        { advancedAccessToken: ['balance-transfers.read'] },
        { oAuth: ['balance-transfers.read'] },
      ],
    },
  })
  .get('/v2/payments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listPaymentsQuery,
    headers: V2Model.listPaymentsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payments API'],
      summary: 'List payments',
      description:
        'Retrieve all payments created with the current website profile.\n\nThe results are paginated.',
      operationId: 'list-payments',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .post('/v2/payments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.createPaymentQuery,
    headers: V2Model.createPaymentHeaders,
    body: 'PaymentRequest',
    response: { 201: t.Void(), 422: t.Void(), 429: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Payments API'],
      summary: 'Create payment',
      description:
        "Payment creation is elemental to the Mollie API: this is where most payment\nimplementations start off.\n\nOnce you have created a payment, you should redirect your customer to the\nURL in the `_links.checkout` property from the response.\n\nTo wrap your head around the payment process, an explanation and flow charts\ncan be found in the 'Accepting payments' guide.\n\nIf you specify the `method` parameter when creating a payment, optional\nadditional parameters may be available for the payment method that are not listed below. Please refer to the\nguide on [method-specific parameters](extra-payment-parameters).",
      operationId: 'create-payment',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.write'] },
        { oAuth: ['payments.write'] },
      ],
    },
  })
  .get('/v2/payments/:paymentId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPaymentParams,
    query: V2Model.getPaymentQuery,
    headers: V2Model.getPaymentHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payments API'],
      summary: 'Get payment',
      description: 'Retrieve a single payment object by its payment ID.',
      operationId: 'get-payment',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .delete('/v2/payments/:paymentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.cancelPaymentParams,
    headers: V2Model.cancelPaymentHeaders,
    body: V2Model.cancelPaymentBody,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payments API'],
      summary: 'Cancel payment',
      description:
        'Depending on the payment method, you may be able to cancel a payment for a certain amount of time — usually until\nthe next business day or as long as the payment status is open.\n\nPayments may also be canceled manually from the Mollie Dashboard.\n\nThe `isCancelable` property on the [Payment object](get-payment) will indicate if the payment can be canceled.',
      operationId: 'cancel-payment',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.write'] },
        { oAuth: ['payments.write'] },
      ],
    },
  })
  .patch('/v2/payments/:paymentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updatePaymentParams,
    headers: V2Model.updatePaymentHeaders,
    body: V2Model.updatePaymentBody,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payments API'],
      summary: 'Update payment',
      description:
        'Certain details of an existing payment can be updated.\n\nUpdating the payment details will not result in a webhook call.',
      operationId: 'update-payment',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.write'] },
        { oAuth: ['payments.write'] },
      ],
    },
  })
  .post('/v2/payments/:paymentId/release-authorization', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.releaseAuthorizationParams,
    headers: V2Model.releaseAuthorizationHeaders,
    body: V2Model.releaseAuthorizationBody,
    response: { 202: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payments API'],
      summary: 'Release payment authorization',
      description:
        'Releases the full remaining authorized amount. Call this endpoint when you will not be making any additional\ncaptures. Payment authorizations may also be released manually from the Mollie Dashboard.\n\nMollie will do its best to process release requests, but it is not guaranteed that it will succeed. It is up to\nthe issuing bank if and when the hold will be released.\n\nIf the request does succeed, the payment status will change to `canceled` for payments without captures.\nIf there is a successful capture, the payment will transition to `paid`.',
      operationId: 'release-authorization',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.write'] },
        { oAuth: ['payments.write'] },
      ],
    },
  })
  .get('/v2/unmatched-credit-transfers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listUnmatchedCreditTransfersQuery,
    headers: V2Model.listUnmatchedCreditTransfersHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Unmatched Credit Transfers API'],
      summary: 'List unmatched credit transfers',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nRetrieves a list of unmatched credit transfers for the profile.\n\nThe results are paginated.',
      operationId: 'list-unmatched-credit-transfers',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['unmatched-credit-transfers.read'] },
        { oAuth: ['unmatched-credit-transfers.read'] },
      ],
    },
  })
  .get('/v2/unmatched-credit-transfers/:unmatchedCreditTransferId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getUnmatchedCreditTransferParams,
    headers: V2Model.getUnmatchedCreditTransferHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Unmatched Credit Transfers API'],
      summary: 'Get unmatched credit transfer',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nRetrieves a single unmatched credit transfer by its identifier.',
      operationId: 'get-unmatched-credit-transfer',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['unmatched-credit-transfers.read'] },
        { oAuth: ['unmatched-credit-transfers.read'] },
      ],
    },
  })
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/match',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.matchUnmatchedCreditTransferParams,
      headers: V2Model.matchUnmatchedCreditTransferHeaders,
      body: 'UnmatchedCreditTransferMatchRequest',
      response: { 201: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Unmatched Credit Transfers API'],
        summary: 'Match unmatched credit transfer',
        description:
          '> 🚧\n>\n> To get access to this functionality, a virtual IBAN must be assigned to your webshop. We are currently rolling out virtual IBANs to our merchant base. Contact our support team or your account/sales manager to request access today.\n\nMatches an unmatched credit transfer to one or more payments, settling the funds accordingly.',
        operationId: 'match-unmatched-credit-transfer',
        security: [
          { apiKey: [] },
          { advancedAccessToken: ['unmatched-credit-transfers.write'] },
          { oAuth: ['unmatched-credit-transfers.write'] },
        ],
      },
    },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/return',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.returnUnmatchedCreditTransferParams,
      headers: V2Model.returnUnmatchedCreditTransferHeaders,
      response: { 201: t.Void(), 404: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Unmatched Credit Transfers API'],
        summary: 'Return unmatched credit transfer',
        description:
          '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns an unmatched credit transfer, sending the funds back to the original sender.',
        operationId: 'return-unmatched-credit-transfer',
        security: [
          { apiKey: [] },
          { advancedAccessToken: ['unmatched-credit-transfers.write'] },
          { oAuth: ['unmatched-credit-transfers.write'] },
        ],
      },
    },
  )
  .post('/v2/sessions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createSessionHeaders,
    body: 'SessionRequest',
    response: { 201: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Checkout Sessions API'],
      summary: 'Create Checkout Session',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta.\n>\n> The `shipping` and `requiredCustomerDetails` properties are still in private beta.\n\nCreate a Checkout Session to start a checkout process with Mollie Components.',
      operationId: 'create-session',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['sessions.write'] },
        { oAuth: ['sessions.write'] },
      ],
    },
  })
  .get('/v2/sessions/:sessionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSessionParams,
    headers: V2Model.getSessionHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Checkout Sessions API'],
      summary: 'Get Checkout Session',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta.\n>\n> The `shipping` and `requiredCustomerDetails` properties are still in private beta.\n\nRetrieve a Checkout Session to view its details and status to inform your customers about the checkout process.',
      operationId: 'get-session',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['sessions.read'] },
        { oAuth: ['sessions.read'] },
      ],
    },
  })
  .get('/v2/methods', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listMethodsQuery,
    headers: V2Model.listMethodsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Methods API'],
      summary: 'List payment methods',
      description:
        'Retrieve all enabled payment methods. The results of this endpoint are\n**not** paginated — unlike most other list endpoints in our API.\n\nFor test mode, all pending and enabled payment methods are returned. If no\npayment methods are requested yet, the most popular payment methods are returned in the test mode. For live\nmode, only fully enabled payment methods are returned.\n\nPayment methods can be requested and enabled via the Mollie Dashboard, or\nvia the [Enable payment method endpoint](enable-method) of the Profiles API.\n\nThe list can optionally be filtered using a number of parameters described\nbelow.\n\nBy default, only payment methods for the Euro currency are returned. If you\nwish to retrieve payment methods which exclusively support other currencies (e.g. Twint), you need to use the\n`amount` parameters.\n\nℹ️ **Note:** This endpoint only returns **online** payment methods. If you wish to retrieve the information about\na non-online payment method, you can use the [Get payment method endpoint](get-method).',
      operationId: 'list-methods',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .get('/v2/methods/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listAllMethodsQuery,
    headers: V2Model.listAllMethodsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Methods API'],
      summary: 'List all payment methods',
      description:
        'Retrieve all payment methods that Mollie offers, regardless of the eligibility of the organization for the specific\nmethod. The results of this endpoint are **not** paginated — unlike most other list endpoints in our API.\n\nThe list can optionally be filtered using a number of parameters described below.\n\nℹ️ **Note:** This endpoint only returns **online** payment methods. If you wish to retrieve the information about\na non-online payment method, you can use the [Get payment method endpoint](get-method).',
      operationId: 'list-all-methods',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .get('/v2/methods/:methodId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getMethodParams,
    query: V2Model.getMethodQuery,
    headers: V2Model.getMethodHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Methods API'],
      summary: 'Get payment method',
      description:
        "Retrieve a single payment method by its ID.\n\nIf a method is not available on this profile, a `404 Not Found` response is\nreturned. If the method is available but not enabled yet, a status `403 Forbidden` is returned. You can enable\npayments methods via the [Enable payment method endpoint](enable-method) of the Profiles API, or via\nthe Mollie Dashboard.\n\nIf you do not know the method's ID, you can use the [methods list\nendpoint](list-methods) to retrieve all payment methods that are available.\n\nAdditionally, it is possible to check if wallet methods such as Apple Pay\nare enabled by passing the wallet ID (`applepay`) as the method ID.",
      operationId: 'get-method',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .post('/v2/profiles/:profileId/methods/:methodId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.enableMethodParams,
    headers: V2Model.enableMethodHeaders,
    response: { 201: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Methods API'],
      summary: 'Enable payment method',
      description:
        'Enable a payment method on a specific profile.\n\nWhen using a profile-specific API credential, the alias `me` can be used\ninstead of the profile ID to refer to the current profile.\n\nSome payment methods require extra steps in order to be activated. In cases\nwhere a step at the payment method provider needs to be completed first, the status will be set to\n`pending-external` and the response will contain a link to complete the activation at the provider.\n\nTo enable voucher or gift card issuers, refer to the [Enable payment method issuer](enable-method-issuer) endpoint.',
      operationId: 'enable-method',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['profiles.write'] },
        { oAuth: ['profiles.write'] },
      ],
    },
  })
  .delete('/v2/profiles/:profileId/methods/:methodId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.disableMethodParams,
    headers: V2Model.disableMethodHeaders,
    response: { 204: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Methods API'],
      summary: 'Disable payment method',
      description:
        'Disable a payment method on a specific profile.\n\nWhen using a profile-specific API credential, the alias `me` can be used\ninstead of the profile ID to refer to the current profile.',
      operationId: 'disable-method',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['profiles.write'] },
        { oAuth: ['profiles.write'] },
      ],
    },
  })
  .post(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.enableMethodIssuerParams,
      headers: V2Model.enableMethodIssuerHeaders,
      body: V2Model.enableMethodIssuerBody,
      response: { 201: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Methods API'],
        summary: 'Enable payment method issuer',
        description:
          'Enable an issuer for a payment method on a specific profile.\n\nCurrently only the payment methods `voucher` and `giftcard` are supported.\n\nWhen using a profile-specific API credential, the alias `me` can be used instead of the profile ID to refer to the\ncurrent profile.',
        operationId: 'enable-method-issuer',
        security: [
          { apiKey: [] },
          { advancedAccessToken: ['profiles.write'] },
          { oAuth: ['profiles.write'] },
        ],
      },
    },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.disableMethodIssuerParams,
      headers: V2Model.disableMethodIssuerHeaders,
      response: { 204: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Methods API'],
        summary: 'Disable payment method issuer',
        description:
          'Disable an issuer for a payment method on a specific profile.\n\nCurrently only the payment methods `voucher` and `giftcard` are supported.\n\nWhen using a profile-specific API credential, the alias `me` can be used instead of the profile ID to refer to the\ncurrent profile.',
        operationId: 'disable-method-issuer',
        security: [
          { apiKey: [] },
          { advancedAccessToken: ['profiles.write'] },
          { oAuth: ['profiles.write'] },
        ],
      },
    },
  )
  .get('/v2/payments/:paymentId/refunds', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listRefundsParams,
    query: V2Model.listRefundsQuery,
    headers: V2Model.listRefundsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Refunds API'],
      summary: 'List payment refunds',
      description:
        'Retrieve a list of all refunds created for a specific payment.\n\nThe results are paginated.',
      operationId: 'list-refunds',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['refunds.read'] },
        { oAuth: ['refunds.read'] },
      ],
    },
  })
  .post('/v2/payments/:paymentId/refunds', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createRefundParams,
    headers: V2Model.createRefundHeaders,
    body: 'RefundRequest',
    response: { 201: t.Void(), 404: t.Void(), 409: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Refunds API'],
      summary: 'Create payment refund',
      description:
        "Creates a refund for a specific payment. The refunded amount is credited to your customer usually either via a bank\ntransfer or by refunding the amount to your customer's credit card.",
      operationId: 'create-refund',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['refunds.write'] },
        { oAuth: ['refunds.write'] },
      ],
    },
  })
  .get('/v2/payments/:paymentId/refunds/:refundId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getRefundParams,
    query: V2Model.getRefundQuery,
    headers: V2Model.getRefundHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Refunds API'],
      summary: 'Get payment refund',
      description: 'Retrieve a single payment refund by its ID and the ID of its parent payment.',
      operationId: 'get-refund',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['refunds.read'] },
        { oAuth: ['refunds.read'] },
      ],
    },
  })
  .delete('/v2/payments/:paymentId/refunds/:refundId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.cancelRefundParams,
    query: V2Model.cancelRefundQuery,
    headers: V2Model.cancelRefundHeaders,
    response: { 204: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Refunds API'],
      summary: 'Cancel payment refund',
      description:
        'Refunds will be executed with a delay of two hours. Until that time, refunds may be canceled manually via the\nMollie Dashboard, or by using this endpoint.\n\nA refund can only be canceled while its `status` field is either `queued` or `pending`. See the\n[Get refund endpoint](get-refund) for more information.',
      operationId: 'cancel-refund',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['refunds.write'] },
        { oAuth: ['refunds.write'] },
      ],
    },
  })
  .get('/v2/refunds', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listAllRefundsQuery,
    headers: V2Model.listAllRefundsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Refunds API'],
      summary: 'List all refunds',
      description: 'Retrieve a list of all of your refunds.\n\nThe results are paginated.',
      operationId: 'list-all-refunds',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['refunds.read'] },
        { oAuth: ['refunds.read'] },
      ],
    },
  })
  .get('/v2/payments/:paymentId/chargebacks', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listChargebacksParams,
    query: V2Model.listChargebacksQuery,
    headers: V2Model.listChargebacksHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Chargebacks API'],
      summary: 'List payment chargebacks',
      description:
        'Retrieve the chargebacks initiated for a specific payment.\n\nThe results are paginated.',
      operationId: 'list-chargebacks',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .get('/v2/payments/:paymentId/chargebacks/:chargebackId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getChargebackParams,
    query: V2Model.getChargebackQuery,
    headers: V2Model.getChargebackHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Chargebacks API'],
      summary: 'Get payment chargeback',
      description:
        'Retrieve a single payment chargeback by its ID and the ID of its parent payment.',
      operationId: 'get-chargeback',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .get('/v2/chargebacks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listAllChargebacksQuery,
    headers: V2Model.listAllChargebacksHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Chargebacks API'],
      summary: 'List all chargebacks',
      description:
        'Retrieve all chargebacks initiated for all your payments.\n\nThe results are paginated.',
      operationId: 'list-all-chargebacks',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .get('/v2/payments/:paymentId/captures', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listCapturesParams,
    query: V2Model.listCapturesQuery,
    headers: V2Model.listCapturesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Captures API'],
      summary: 'List captures',
      description:
        'Retrieve a list of all captures created for a specific payment.\n\nThe results are paginated.',
      operationId: 'list-captures',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .post('/v2/payments/:paymentId/captures', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createCaptureParams,
    headers: V2Model.createCaptureHeaders,
    body: 'EntityCapture',
    response: { 201: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Captures API'],
      summary: 'Create capture',
      description:
        "Capture an *authorized* payment.\n\nSome payment methods allow you to first collect a customer's authorization,\nand capture the amount at a later point.\n\nBy default, Mollie captures payments automatically. If however you\nconfigured your payment with `captureMode: manual`, you can capture the payment using this endpoint after\nhaving collected the customer's authorization.",
      operationId: 'create-capture',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.write'] },
        { oAuth: ['payments.write'] },
      ],
    },
  })
  .get('/v2/payments/:paymentId/captures/:captureId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getCaptureParams,
    query: V2Model.getCaptureQuery,
    headers: V2Model.getCaptureHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Captures API'],
      summary: 'Get capture',
      description: 'Retrieve a single payment capture by its ID and the ID of its parent\npayment.',
      operationId: 'get-capture',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .post('/v2/wallets/applepay/sessions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.requestApplePayPaymentSessionHeaders,
    body: V2Model.requestApplePayPaymentSessionBody,
    response: { 201: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Wallets API'],
      summary: 'Request Apple Pay payment session',
      description:
        "When integrating Apple Pay in your own checkout on the web, you need to\n[provide merchant validation](https://developer.apple.com/documentation/apple_pay_on_the_web/apple_pay_js_api/providing_merchant_validation).\nThis is normally done using Apple's\n[Requesting an Apple Pay Session](https://developer.apple.com/documentation/apple_pay_on_the_web/apple_pay_js_api/requesting_an_apple_pay_payment_session).\nThe merchant validation proves to Apple that a validated merchant is calling the Apple Pay Javascript APIs.\n\nTo integrate Apple Pay via Mollie, you will have to call the Mollie API instead of Apple's API. The response of this\nAPI call can then be passed as-is to the completion method, `completeMerchantValidation`.\n\nBefore requesting an Apple Pay Payment Session, you must place the domain validation file on your server at:\n`https://[domain]/.well-known/apple-developer-merchantid-domain-association`. Without this file, it will not be\npossible to use Apple Pay on your domain.\n\nEach new transaction requires a new payment session object. Merchant session objects are not reusable, and they\nexpire after five minutes.\n\nPayment sessions cannot be requested directly from the browser. The request must be sent from your server. For the\nfull documentation, see the official\n[Apple Pay JS API](https://developer.apple.com/documentation/apple_pay_on_the_web/apple_pay_js_api) documentation.",
      operationId: 'request-apple-pay-payment-session',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.write'] },
        { oAuth: ['payments.write'] },
      ],
    },
  })
  .get('/v2/payment-links', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listPaymentLinksQuery,
    headers: V2Model.listPaymentLinksHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payment Links API'],
      summary: 'List payment links',
      description: 'Retrieve a list of all payment links.\n\nThe results are paginated.',
      operationId: 'list-payment-links',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payment-links.read'] },
        { oAuth: ['payment-links.read'] },
      ],
    },
  })
  .post('/v2/payment-links', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createPaymentLinkHeaders,
    body: V2Model.createPaymentLinkBody,
    response: { 201: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payment Links API'],
      summary: 'Create payment link',
      description:
        'With the Payment links API you can generate payment links that by default, unlike regular payments, do not expire.\nThe payment link can be shared with your customers and will redirect them to them the payment page where they can\ncomplete the payment. A [payment](get-payment) will only be created once the customer initiates the payment.',
      operationId: 'create-payment-link',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payment-links.write'] },
        { oAuth: ['payment-links.write'] },
      ],
    },
  })
  .get('/v2/payment-links/:paymentLinkId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPaymentLinkParams,
    query: V2Model.getPaymentLinkQuery,
    headers: V2Model.getPaymentLinkHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payment Links API'],
      summary: 'Get payment link',
      description: 'Retrieve a single payment link by its ID.',
      operationId: 'get-payment-link',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payment-links.read'] },
        { oAuth: ['payment-links.read'] },
      ],
    },
  })
  .delete('/v2/payment-links/:paymentLinkId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.deletePaymentLinkParams,
    headers: V2Model.deletePaymentLinkHeaders,
    body: V2Model.deletePaymentLinkBody,
    response: { 204: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payment Links API'],
      summary: 'Delete payment link',
      description:
        'Payment links which have not been opened and no payments have been made yet can be deleted entirely.\nThis can be useful for removing payment links that have been incorrectly configured or that are no longer relevant.\n\nOnce deleted, the payment link will no longer show up in the API or Mollie dashboard.\n\nTo simply disable a payment link without fully deleting it, you can use the `archived` parameter on the\n[Update payment link](update-payment-link) endpoint instead.',
      operationId: 'delete-payment-link',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payment-links.write'] },
        { oAuth: ['payment-links.write'] },
      ],
    },
  })
  .patch('/v2/payment-links/:paymentLinkId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updatePaymentLinkParams,
    headers: V2Model.updatePaymentLinkHeaders,
    body: V2Model.updatePaymentLinkBody,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payment Links API'],
      summary: 'Update payment link',
      description: 'Certain details of an existing payment link can be updated.',
      operationId: 'update-payment-link',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payment-links.write'] },
        { oAuth: ['payment-links.write'] },
      ],
    },
  })
  .get('/v2/payment-links/:paymentLinkId/payments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPaymentLinkPaymentsParams,
    query: V2Model.getPaymentLinkPaymentsQuery,
    headers: V2Model.getPaymentLinkPaymentsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payment Links API'],
      summary: 'Get payment link payments',
      description:
        'Retrieve the list of payments for a specific payment link.\n\nThe results are paginated.',
      operationId: 'get-payment-link-payments',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payment-links.read'] },
        { oAuth: ['payment-links.read'] },
      ],
    },
  })
  .get('/v2/terminals', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listTerminalsQuery,
    headers: V2Model.listTerminalsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Terminals API'],
      summary: 'List terminals',
      description:
        'Retrieve a list of all physical point-of-sale devices.\n\nThe results are paginated.',
      operationId: 'list-terminals',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['terminals.read'] },
        { oAuth: ['terminals.read'] },
      ],
    },
  })
  .get('/v2/terminals/:terminalId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTerminalParams,
    query: V2Model.getTerminalQuery,
    headers: V2Model.getTerminalHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Terminals API'],
      summary: 'Get terminal',
      description: 'Retrieve a single terminal by its ID.',
      operationId: 'get-terminal',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['terminals.read'] },
        { oAuth: ['terminals.read'] },
      ],
    },
  })
  .get('/v2/terminals/pairing-codes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.terminalsListPairingCodesQuery,
    headers: V2Model.terminalsListPairingCodesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Terminals API'],
      summary: 'List terminal pairing codes',
      description:
        '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nReturns your pairing codes: `active`, `expired`, and `revoked`. Results are paginated.\n\nWe keep a pairing code for one month after it is revoked or expires, then delete it. Deleted codes drop out of\nthis list. Active pairing codes are never deleted.',
      operationId: 'terminals-list-pairing-codes',
      security: [{ apiKey: [] }, { oAuth: ['terminals.read'] }],
    },
  })
  .post('/v2/terminals/pairing-codes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.terminalsRequestPairingCodeQuery,
    headers: V2Model.terminalsRequestPairingCodeHeaders,
    body: V2Model.terminalsRequestPairingCodeBody,
    response: { 201: t.Void(), 403: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Terminals API'],
      summary: 'Request terminal pairing code',
      description:
        '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nRequest a pairing code to onboard a point-of-sale terminal.\n\nThe response includes a human-readable `code` for manual entry on the terminal, and a QR Code as a\nbase64 encoded SVG data URI for scanning if you specify the query parameter `include` with value `details.qrCode`.\n\nPairing codes expire after 90 days (see `expiresAt`) and can be used multiple times.',
      operationId: 'terminals-request-pairing-code',
      security: [{ apiKey: [] }, { oAuth: ['terminals.write'] }],
    },
  })
  .get('/v2/terminals/pairing-codes/:pairingCodeId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.terminalsGetPairingCodeParams,
    query: V2Model.terminalsGetPairingCodeQuery,
    headers: V2Model.terminalsGetPairingCodeHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Terminals API'],
      summary: 'Get terminal pairing code',
      description:
        '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nGet a pairing code to onboard a point-of-sale terminal.\n\nThe response includes a human-readable `code` for manual entry on the terminal and, optionally, a QR Code as a\nbase64 encoded SVG data URI when you use the `include` query parameter with value `details.qrCode`.\n\nWe keep a pairing code for one month after it is revoked or expires, then delete it. Once deleted, this endpoint\nreturns a 404. Active pairing codes are never deleted.',
      operationId: 'terminals-get-pairing-code',
      security: [{ apiKey: [] }, { oAuth: ['terminals.read'] }],
    },
  })
  .delete('/v2/terminals/pairing-codes/:pairingCodeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.terminalsRevokePairingCodeParams,
    headers: V2Model.terminalsRevokePairingCodeHeaders,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Terminals API'],
      summary: 'Revoke terminal pairing code',
      description:
        '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nRevoke a pairing code, preventing the onboarding of new point-of-sale terminals.\n\nTerminals that have already paired with this code are not affected.\n\nWe keep a revoked pairing code for one month, then delete it. Once deleted, this endpoint returns a 404.',
      operationId: 'terminals-revoke-pairing-code',
      security: [{ apiKey: [] }, { oAuth: ['terminals.write'] }],
    },
  })
  .get('/v2/payments/:paymentId/disputes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listPaymentDisputesParams,
    query: V2Model.listPaymentDisputesQuery,
    headers: V2Model.listPaymentDisputesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Disputes API'],
      summary: 'List payment disputes',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns disputes linked to a payment.',
      operationId: 'list-payment-disputes',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['disputes.read'] },
        { oAuth: ['disputes.read'] },
      ],
    },
  })
  .get('/v2/disputes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listDisputesQuery,
    headers: V2Model.listDisputesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Disputes API'],
      summary: 'List disputes',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns disputes for the authenticated merchant. Filter by status or payment ID, or sort by response deadline.\nFor update-time synchronization, sort by `updatedAt` in ascending order and follow each next link unchanged.\nPages can repeat disputes. This is an at-least-once scan, not an exactly-once change feed.',
      operationId: 'list-disputes',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['disputes.read'] },
        { oAuth: ['disputes.read'] },
      ],
    },
  })
  .get('/v2/disputes/:disputeId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDisputeParams,
    query: V2Model.getDisputeQuery,
    headers: V2Model.getDisputeHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Disputes API'],
      summary: 'Get dispute',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns details about a dispute, including its status, reason, amount, related payment, and requested embeds.',
      operationId: 'get-dispute',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['disputes.read'] },
        { oAuth: ['disputes.read'] },
      ],
    },
  })
  .get('/v2/disputes/:disputeId/defenses', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listDefensesParams,
    query: V2Model.listDefensesQuery,
    headers: V2Model.listDefensesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Disputes API'],
      summary: 'List defenses',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns defenses submitted for a dispute. Each defense contains the merchant's explanation and evidence.",
      operationId: 'list-defenses',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['disputes.read'] },
        { oAuth: ['disputes.read'] },
      ],
    },
  })
  .post('/v2/disputes/:disputeId/defenses', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createDefenseParams,
    query: V2Model.createDefenseQuery,
    headers: V2Model.createDefenseHeaders,
    body: 'CreateDefenseRequest',
    response: {
      202: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Disputes API'],
      summary: 'Create defense',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nSubmits a defense for a dispute. The API stores the defense before it submits the defense to the payment provider\nasynchronously. Reuse the same idempotency key when you retry a request.',
      operationId: 'create-defense',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['disputes.write'] },
        { oAuth: ['disputes.write'] },
      ],
    },
  })
  .post('/v2/disputes/:disputeId/resolutions', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createDisputeResolutionParams,
    query: V2Model.createDisputeResolutionQuery,
    headers: V2Model.createDisputeResolutionHeaders,
    body: V2Model.createDisputeResolutionBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Disputes API'],
      summary: 'Create dispute resolution',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nAccepting the loss is an available action for a dispute.\n\nAccepting the loss means that you have no evidence to submit and acknowledge the dispute as lost.\n\nThe dispute status changes to `lost`. The payment provider may create a chargeback or confirm an existing\nchargeback.\n\nThe API processes this request synchronously. The action is irreversible.\nReuse the same idempotency key when you retry a request.',
      operationId: 'create-dispute-resolution',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['disputes.write'] },
        { oAuth: ['disputes.write'] },
      ],
    },
  })
  .get('/v2/disputes/:disputeId/defenses/:defenseId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDefenseParams,
    query: V2Model.getDefenseQuery,
    headers: V2Model.getDefenseHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Disputes API'],
      summary: 'Get defense',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nRetrieves the details of a specific defense, including all evidence and the merchant's explanation. Useful for\nreviewing previously submitted responses to a dispute.",
      operationId: 'get-defense',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['disputes.read'] },
        { oAuth: ['disputes.read'] },
      ],
    },
  })
  .get('/v2/files', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listFilesQuery,
    headers: V2Model.listFilesHeaders,
    response: { 200: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Files API'],
      summary: 'List files',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n> At present, file uploads and downloads are only supported for dispute evidence.\n\nRetrieves a list of files uploaded to the platform.',
      operationId: 'list-files',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['files.read'] },
        { oAuth: ['files.read'] },
      ],
    },
  })
  .post('/v2/files', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.uploadFileHeaders,
    body: V2Model.uploadFileBody,
    response: { 201: t.Void(), 400: t.Void(), 413: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Files API'],
      summary: 'Upload file',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n> At present, file uploads and downloads are only supported for dispute evidence.\n\nUploads a file to the platform. The file must be sent as multipart/form-data and comply with RFC 2388.\nCurrently, only files with the purpose `dispute-evidence` are accepted.',
      operationId: 'upload-file',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['files.write'] },
        { oAuth: ['files.write'] },
      ],
    },
  })
  .get('/v2/files/:fileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFileParams,
    headers: V2Model.getFileHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Files API'],
      summary: 'Get file',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n> At present, file uploads and downloads are only supported for dispute evidence.\n\nRetrieves the details of a previously uploaded file.',
      operationId: 'get-file',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['files.read'] },
        { oAuth: ['files.read'] },
      ],
    },
  })
  .get('/v2/payments/:paymentId/routes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.paymentListRoutesParams,
    query: V2Model.paymentListRoutesQuery,
    headers: V2Model.paymentListRoutesHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Delayed Routing API'],
      summary: 'List payment routes',
      description: 'Retrieve a list of all routes created for a specific payment.',
      operationId: 'payment-list-routes',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .post('/v2/payments/:paymentId/routes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.paymentCreateRouteParams,
    headers: V2Model.paymentCreateRouteHeaders,
    body: 'RouteCreateRequest',
    response: { 201: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Delayed Routing API'],
      summary: 'Create a delayed route',
      description:
        'Create a route for a specific payment.\nThe routed amount is credited to the account of your customer.',
      operationId: 'payment-create-route',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.write'] },
        { oAuth: ['payments.write'] },
      ],
    },
  })
  .get('/v2/payments/:paymentId/routes/:routeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.paymentGetRouteParams,
    headers: V2Model.paymentGetRouteHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Delayed Routing API'],
      summary: 'Get a delayed route',
      description: 'Retrieve a single route created for a specific payment.',
      operationId: 'payment-get-route',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.read'] },
        { oAuth: ['payments.read'] },
      ],
    },
  })
  .get('/v2/customers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listCustomersQuery,
    headers: V2Model.listCustomersHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Customers API'],
      summary: 'List customers',
      description: 'Retrieve a list of all customers.\n\nThe results are paginated.',
      operationId: 'list-customers',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['customers.read'] },
        { oAuth: ['customers.read'] },
      ],
    },
  })
  .post('/v2/customers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createCustomerHeaders,
    body: 'EntityCustomer',
    response: { 201: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Customers API'],
      summary: 'Create customer',
      description:
        'Creates a simple minimal representation of a customer. Payments, recurring mandates, and subscriptions can be linked\nto this customer object, which simplifies management of recurring payments.\n\nOnce registered, customers will also appear in your Mollie dashboard.',
      operationId: 'create-customer',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['customers.write'] },
        { oAuth: ['customers.write'] },
      ],
    },
  })
  .get('/v2/customers/:customerId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getCustomerParams,
    query: V2Model.getCustomerQuery,
    headers: V2Model.getCustomerHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Customers API'],
      summary: 'Get customer',
      description: 'Retrieve a single customer by its ID.',
      operationId: 'get-customer',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['customers.read'] },
        { oAuth: ['customers.read'] },
      ],
    },
  })
  .delete('/v2/customers/:customerId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteCustomerParams,
    headers: V2Model.deleteCustomerHeaders,
    body: V2Model.deleteCustomerBody,
    response: { 204: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Customers API'],
      summary: 'Delete customer',
      description:
        'Delete a customer. All mandates and subscriptions created for this customer will be canceled as well.',
      operationId: 'delete-customer',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['customers.write'] },
        { oAuth: ['customers.write'] },
      ],
    },
  })
  .patch('/v2/customers/:customerId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateCustomerParams,
    headers: V2Model.updateCustomerHeaders,
    body: V2Model.updateCustomerBody,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Customers API'],
      summary: 'Update customer',
      description:
        'Update an existing customer.\n\nFor an in-depth explanation of each parameter, refer to the [Create customer](create-customer) endpoint.',
      operationId: 'update-customer',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['customers.write'] },
        { oAuth: ['customers.write'] },
      ],
    },
  })
  .get('/v2/customers/:customerId/payments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listCustomerPaymentsParams,
    query: V2Model.listCustomerPaymentsQuery,
    headers: V2Model.listCustomerPaymentsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Customers API'],
      summary: 'List customer payments',
      description: 'Retrieve all payments linked to the customer.',
      operationId: 'list-customer-payments',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['customers.read', 'payments.read'] },
        { oAuth: ['customers.read', 'payments.read'] },
      ],
    },
  })
  .post('/v2/customers/:customerId/payments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createCustomerPaymentParams,
    headers: V2Model.createCustomerPaymentHeaders,
    body: 'PaymentRequest',
    response: { 201: t.Void(), 422: t.Void(), 429: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Customers API'],
      summary: 'Create customer payment',
      description:
        'Creates a payment for the customer.\n\nLinking customers to payments enables you to:\n\n* Keep track of payment preferences for your customers\n* Allow your customers to charge a previously used credit card with a single click in our hosted checkout\n* Improve payment insights in the Mollie dashboard\n* Use recurring payments\n\nThis endpoint is effectively an alias of the [Create payment endpoint](create-payment) with the `customerId`\nparameter predefined.',
      operationId: 'create-customer-payment',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['payments.write'] },
        { oAuth: ['payments.write'] },
      ],
    },
  })
  .get('/v2/customers/:customerId/mandates', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listMandatesParams,
    query: V2Model.listMandatesQuery,
    headers: V2Model.listMandatesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Mandates API'],
      summary: 'List mandates',
      description: 'Retrieve a list of all mandates.\n\nThe results are paginated.',
      operationId: 'list-mandates',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['mandates.read'] },
        { oAuth: ['mandates.read'] },
      ],
    },
  })
  .post('/v2/customers/:customerId/mandates', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createMandateParams,
    headers: V2Model.createMandateHeaders,
    body: 'MandateRequest',
    response: { 201: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Mandates API'],
      summary: 'Create mandate',
      description:
        "Create a mandate for a specific customer. Mandates allow you to charge a customer's card, PayPal account or bank\naccount recurrently.\n\nIt is only possible to create mandates for IBANs and PayPal billing agreements with this endpoint. To create\nmandates for cards, your customers need to perform a 'first payment' with their card.",
      operationId: 'create-mandate',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['mandates.write'] },
        { oAuth: ['mandates.write'] },
      ],
    },
  })
  .get('/v2/customers/:customerId/mandates/:mandateId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getMandateParams,
    query: V2Model.getMandateQuery,
    headers: V2Model.getMandateHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Mandates API'],
      summary: 'Get mandate',
      description:
        "Retrieve a single mandate by its ID. Depending on the type of mandate, the object will contain the customer's bank\naccount details, card details, or PayPal account details.",
      operationId: 'get-mandate',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['mandates.read'] },
        { oAuth: ['mandates.read'] },
      ],
    },
  })
  .delete('/v2/customers/:customerId/mandates/:mandateId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.revokeMandateParams,
    headers: V2Model.revokeMandateHeaders,
    body: V2Model.revokeMandateBody,
    response: { 204: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Mandates API'],
      summary: 'Revoke mandate',
      description:
        "Revoke a customer's mandate. You will no longer be able to charge the customer's bank account or card with this\nmandate, and all connected subscriptions will be canceled.",
      operationId: 'revoke-mandate',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['mandates.write'] },
        { oAuth: ['mandates.write'] },
      ],
    },
  })
  .get('/v2/customers/:customerId/subscriptions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.listSubscriptionsParams,
    query: V2Model.listSubscriptionsQuery,
    headers: V2Model.listSubscriptionsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Subscriptions API'],
      summary: 'List customer subscriptions',
      description: 'Retrieve all subscriptions of a customer.\n\nThe results are paginated.',
      operationId: 'list-subscriptions',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['subscriptions.read'] },
        { oAuth: ['subscriptions.read'] },
      ],
    },
  })
  .post('/v2/customers/:customerId/subscriptions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createSubscriptionParams,
    headers: V2Model.createSubscriptionHeaders,
    body: 'SubscriptionRequest',
    response: { 201: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Subscriptions API'],
      summary: 'Create subscription',
      description:
        'With subscriptions, you can schedule recurring payments to take place at regular intervals.\n\nFor example, by simply specifying an `amount` and an `interval`, you can create an endless subscription to charge a\nmonthly fee, until you cancel the subscription.\n\nOr, you could use the times parameter to only charge a limited number of times, for example to split a big\ntransaction in multiple parts.\n\nA few example usages:\n\n`amount[currency]="EUR"` `amount[value]="5.00"` `interval="2 weeks"`\nYour customer will be charged €5 once every two weeks.\n\n`amount[currency]="EUR"` `amount[value]="20.00"` `interval="1 day" times=5`\nYour customer will be charged €20 every day, for five consecutive days.\n\n`amount[currency]="EUR"` `amount[value]="10.00"` `interval="1 month"`\n`startDate="2018-04-30"`\nYour customer will be charged €10 on the last day of each month, starting in April 2018.',
      operationId: 'create-subscription',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['subscriptions.write'] },
        { oAuth: ['subscriptions.write'] },
      ],
    },
  })
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.getSubscriptionParams,
      query: V2Model.getSubscriptionQuery,
      headers: V2Model.getSubscriptionHeaders,
      response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Subscriptions API'],
        summary: 'Get subscription',
        description: 'Retrieve a single subscription by its ID and the ID of its parent customer.',
        operationId: 'get-subscription',
        security: [
          { apiKey: [] },
          { advancedAccessToken: ['subscriptions.read'] },
          { oAuth: ['subscriptions.read'] },
        ],
      },
    },
  )
  .delete(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.cancelSubscriptionParams,
      headers: V2Model.cancelSubscriptionHeaders,
      body: V2Model.cancelSubscriptionBody,
      response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Subscriptions API'],
        summary: 'Cancel subscription',
        description:
          'Cancel an existing subscription. Canceling a subscription has no effect on the mandates of the customer.',
        operationId: 'cancel-subscription',
        security: [
          { apiKey: [] },
          { advancedAccessToken: ['subscriptions.write'] },
          { oAuth: ['subscriptions.write'] },
        ],
      },
    },
  )
  .patch(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.updateSubscriptionParams,
      headers: V2Model.updateSubscriptionHeaders,
      body: V2Model.updateSubscriptionBody,
      response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Subscriptions API'],
        summary: 'Update subscription',
        description:
          'Update an existing subscription.\n\nCanceled subscriptions cannot be updated.\n\nFor an in-depth explanation of each parameter, refer to the [Create subscription](create-subscription) endpoint.',
        operationId: 'update-subscription',
        security: [
          { apiKey: [] },
          { advancedAccessToken: ['subscriptions.write'] },
          { oAuth: ['subscriptions.write'] },
        ],
      },
    },
  )
  .get('/v2/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listAllSubscriptionsQuery,
    headers: V2Model.listAllSubscriptionsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Subscriptions API'],
      summary: 'List all subscriptions',
      description:
        'Retrieve all subscriptions initiated across all your customers.\n\nThe results are paginated.',
      operationId: 'list-all-subscriptions',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['subscriptions.read'] },
        { oAuth: ['subscriptions.read'] },
      ],
    },
  })
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId/payments',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.listSubscriptionPaymentsParams,
      query: V2Model.listSubscriptionPaymentsQuery,
      headers: V2Model.listSubscriptionPaymentsHeaders,
      response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Subscriptions API'],
        summary: 'List subscription payments',
        description:
          'Retrieve all payments of a specific subscription.\n\nThe results are paginated.',
        operationId: 'list-subscription-payments',
        security: [
          { apiKey: [] },
          { advancedAccessToken: ['subscriptions.read', 'payments.read'] },
          { oAuth: ['subscriptions.read', 'payments.read'] },
        ],
      },
    },
  )
  .get('/v2/sales-invoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listSalesInvoicesQuery,
    headers: V2Model.listSalesInvoicesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Sales Invoices API'],
      summary: 'List sales invoices',
      description:
        'Retrieve a list of all sales invoices created through the API.\n\nThe results are paginated.',
      operationId: 'list-sales-invoices',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['sales-invoices.read'] },
        { oAuth: ['sales-invoices.read'] },
      ],
    },
  })
  .post('/v2/sales-invoices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createSalesInvoiceHeaders,
    body: 'SalesInvoiceRequest',
    response: { 201: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Sales Invoices API'],
      summary: 'Create sales invoice',
      description:
        'With the Sales Invoice API you can generate sales invoices to send to your customers.',
      operationId: 'create-sales-invoice',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['sales-invoices.write'] },
        { oAuth: ['sales-invoices.write'] },
      ],
    },
  })
  .get('/v2/sales-invoices/:salesInvoiceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSalesInvoiceParams,
    query: V2Model.getSalesInvoiceQuery,
    headers: V2Model.getSalesInvoiceHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Sales Invoices API'],
      summary: 'Get sales invoice',
      description: 'Retrieve a single sales invoice by its ID.',
      operationId: 'get-sales-invoice',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['sales-invoices.read'] },
        { oAuth: ['sales-invoices.read'] },
      ],
    },
  })
  .delete('/v2/sales-invoices/:salesInvoiceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteSalesInvoiceParams,
    headers: V2Model.deleteSalesInvoiceHeaders,
    body: 'DeleteValuesSalesInvoice',
    response: { 204: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Sales Invoices API'],
      summary: 'Delete sales invoice',
      description:
        'Sales invoices which are in status `draft` can be deleted. For all other statuses, please use the\n[Update sales invoice](update-sales-invoice) endpoint instead.',
      operationId: 'delete-sales-invoice',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['sales-invoices.write'] },
        { oAuth: ['sales-invoices.write'] },
      ],
    },
  })
  .patch('/v2/sales-invoices/:salesInvoiceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateSalesInvoiceParams,
    headers: V2Model.updateSalesInvoiceHeaders,
    body: V2Model.updateSalesInvoiceBody,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Sales Invoices API'],
      summary: 'Update sales invoice',
      description:
        'Certain details of an existing sales invoice can be updated. For `draft` it is all values listed below, but for\nstatuses `paid` and `issued` there are certain additional requirements (`paymentDetails` and `emailDetails`,\nrespectively).',
      operationId: 'update-sales-invoice',
      security: [
        { apiKey: [] },
        { advancedAccessToken: ['sales-invoices.write'] },
        { oAuth: ['sales-invoices.write'] },
      ],
    },
  })
  .get('/v2/business-accounts/accounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listBusinessAccountsQuery,
    headers: V2Model.listBusinessAccountsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Accounts API'],
      summary: 'List business accounts',
      description:
        '> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nRetrieve all business accounts for the authenticated organization.\n\nThe results are paginated.',
      operationId: 'list-business-accounts',
      security: [{ oAuth: ['business-accounts.read'] }],
    },
  })
  .post('/v2/business-accounts/accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createBusinessAccountHeaders,
    body: V2Model.createBusinessAccountBody,
    response: { 201: t.Void(), 400: t.Void(), 409: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Accounts API'],
      summary: 'Create business account',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\n> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nCreate a new business account for the authenticated organization.\n\nThe response contains the newly created business account.\n\nEach organization can have up to 5 active business accounts. Need more? [Contact us](https://www.mollie.com/contact)\nand we'll help you out.",
      operationId: 'create-business-account',
      security: [{ oAuth: ['business-accounts.write'] }],
    },
  })
  .get('/v2/business-accounts/accounts/:businessAccountId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getBusinessAccountParams,
    query: V2Model.getBusinessAccountQuery,
    headers: V2Model.getBusinessAccountHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Accounts API'],
      summary: 'Get business account',
      description:
        '> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nRetrieve a single business account object by its account ID. This allows you to check the current status,\nbalance, and account details.',
      operationId: 'get-business-account',
      security: [{ oAuth: ['business-accounts.read'] }],
    },
  })
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.listBusinessAccountTransactionsParams,
      query: V2Model.listBusinessAccountTransactionsQuery,
      headers: V2Model.listBusinessAccountTransactionsHeaders,
      response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Accounts API'],
        summary: 'List transactions',
        description:
          '> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nRetrieve all transactions for a specific business account.\n\nThe results are paginated.',
        operationId: 'list-business-account-transactions',
        security: [{ oAuth: ['business-accounts.read'] }],
      },
    },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions/:transactionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.getBusinessAccountTransactionParams,
      query: V2Model.getBusinessAccountTransactionQuery,
      headers: V2Model.getBusinessAccountTransactionHeaders,
      response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Accounts API'],
        summary: 'Get transaction',
        description:
          '> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nRetrieve a single transaction object by its transaction ID. This allows you to check the details,\namount, counterparty, and balance impact of a specific transaction.',
        operationId: 'get-business-account-transaction',
        security: [{ oAuth: ['business-accounts.read'] }],
      },
    },
  )
  .post('/v2/business-accounts/transfers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createTransferHeaders,
    body: 'TransferRequest',
    response: { 201: t.Void(), 422: t.Void(), 429: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Transfers API'],
      summary: 'Create transfer',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nCreate a SEPA Credit Transfer from your Mollie Business Account.\n\nTo initiate a transfer, you must provide the transfer scheme, the amount, the debtor IBAN (your Mollie Business\nAccount IBAN), and the creditor (recipient) details.\n\nEach request must include an `Idempotency-Key` header to prevent duplicate transfers, and must be signed using the\n`X-Client-Signature` and `X-Client-Signed-At` headers.\n\n### Simulating transfer scenarios in test mode\n\nIn test mode, you can simulate various transfer scenarios by adjusting the transfer amount. This allows you to\nmimic the typical status progression of a real-world transfer. Note that a transfer's progression will stop once\nit reaches a final status: `blocked`, `failed`, `processed`, or `returned`.\n\n| Amount  | Scenario                                            | Webhook sequence                                                                                                                                                   |\n|---------|-----------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| `11.00` | Transfer initiated, pending review by Mollie        | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.pending-review`                                         |\n| `12.00` | Transfer initiated, blocked by Mollie               | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.pending-review` → `business-account-transfer.blocked`   |\n| `13.00` | Transfer initiated, failed on scheme submission     | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.failed`                                                 |\n| `14.00` | Transfer processed, then returned by receiving bank | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.processed` → `business-account-transfer.returned`       |\n| Other   | Default: transfer is processed                      | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.processed`                                              |",
      operationId: 'create-transfer',
      security: [{ advancedAccessToken: ['business-account-transfers.write'] }],
    },
  })
  .get(
    '/v2/business-accounts/transfers/:businessAccountsTransferId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.getTransferParams,
      query: V2Model.getTransferQuery,
      headers: V2Model.getTransferHeaders,
      response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Transfers API'],
        summary: 'Get transfer',
        description:
          '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieve a single transfer object by its transfer ID. This allows you to check the current status\nand details of a previously created transfer.',
        operationId: 'get-transfer',
        security: [{ advancedAccessToken: ['business-account-transfers.read'] }],
      },
    },
  )
  .post('/v2/business-accounts/payee-verifications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.verifyPayeeHeaders,
    body: 'VerificationOfPayeeRequest',
    response: { 200: t.Void(), 422: t.Void(), 429: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Verify Payee API'],
      summary: 'Verify Payee',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nPerform a Verification of Payee (VoP) check. This allows you to verify the account holder name against the\nrecords held by the receiving bank before initiating a transfer.\n\nThe verification result indicates whether the provided name matches, closely matches, or does not match the\nname on file at the receiving bank. This helps prevent misdirected payments.\n\n### Simulating verification scenarios in test mode\n\nIn test mode, you can simulate various verification outcomes by adjusting the creditor name in the\n`creditorBankAccount.accountHolderName` property. This allows you to test all possible Verification of Payee\nresults without needing special properties. The names are case insensitive.\n\n| Account holder name                    | Scenario                                      | Verification result | Suggested name |\n|----------------------------------------|-----------------------------------------------|---------------------|----------------|\n| `John Close Match`                     | Name closely matches the bank records          | `close-match`       | `John Match`   |\n| `John No Match`                        | Name does not match the bank records           | `no-match`          | —              |\n| `John Unavailable`                     | Verification is not available                  | `not-available`     | —              |\n| Any other name                         | Default: name matches the bank records         | `match`             | —              |',
      operationId: 'verify-payee',
      security: [{ advancedAccessToken: ['business-account-payee-verifications.write'] }],
    },
  })
  .get('/v2/business-accounts/draft-transfers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listDraftTransfersQuery,
    headers: V2Model.listDraftTransfersHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Draft Transfers API'],
      summary: 'List draft transfers',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieves a list of draft transfers created via this API for the organization.\n\nThe results are paginated.\n\nIn test mode, this returns synthetic draft transfers only, not your real data.',
      operationId: 'list-draft-transfers',
      security: [
        { advancedAccessToken: ['business-account-draft-transfers.read'] },
        { oAuth: ['business-account-draft-transfers.read'] },
      ],
    },
  })
  .post('/v2/business-accounts/draft-transfers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createDraftTransferHeaders,
    body: 'CreateDraftTransferRequest',
    response: { 201: t.Void(), 400: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Draft Transfers API'],
      summary: 'Create draft transfer',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nCreates a draft transfer. The draft transfer immediately enters `pending-review` and appears in the\ninitiator's queue in Mollie Apps. It carries no legal weight and moves no funds until a human initiator\napproves it there.\n\n### Test mode\n\nCreating a draft transfer always returns a synthetic draft in `pending-review` status, using synthetic data,\nsame as in live mode. No real funds move and nothing is sent to Mollie Apps.\n\nEditing a draft transfer after creation is not supported via the API. Instead, depending on the amount, you\ncan simulate different outcomes for the initiator's decision at creation time:\n\n| Amount  | Simulated outcome                                    | Webhook sequence                                                                                  |\n|---------|-------------------------------------------------------|----------------------------------------------------------------------------------------------------|\n| `13.00` | Declined by the initiator, with a free-text reason     | `business-account-draft-transfer.created` → `business-account-draft-transfer.declined`             |\n| `14.00` | Approved                                               | `business-account-draft-transfer.created` → `business-account-draft-transfer.approved`             |\n| Other   | Default behavior (pending review)                      | `business-account-draft-transfer.created`                                                          |\n\nThe webhooks fire asynchronously, with a short delay between them to mimic real timing. [Get](get-draft-transfer)\nand [list](list-draft-transfers) reflect the simulated outcome once it lands.\n\nCancelling (via `DELETE`) is unaffected by the amount: it always transitions the draft to `declined` with\n`statusReason.code` set to `deleted-by-creator`, the same as in live mode.",
      operationId: 'create-draft-transfer',
      security: [
        { advancedAccessToken: ['business-account-draft-transfers.write'] },
        { oAuth: ['business-account-draft-transfers.write'] },
      ],
    },
  })
  .get(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.getDraftTransferParams,
      query: V2Model.getDraftTransferQuery,
      headers: V2Model.getDraftTransferHeaders,
      response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Draft Transfers API'],
        summary: 'Get draft transfer',
        description:
          '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieves a single draft transfer by its identifier.\n\nOnly draft transfers created via this API are visible via this endpoint. Draft transfers created in Mollie\nApps return a `404`, even though they appear in the [list endpoint](list-draft-transfers).\n\nIn test mode, this returns synthetic data only, not your real draft transfer. See [Create draft\ntransfer](create-draft-transfer) for how to simulate `approved` and `declined` outcomes.',
        operationId: 'get-draft-transfer',
        security: [
          { advancedAccessToken: ['business-account-draft-transfers.read'] },
          { oAuth: ['business-account-draft-transfers.read'] },
        ],
      },
    },
  )
  .delete(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.cancelDraftTransferParams,
      headers: V2Model.cancelDraftTransferHeaders,
      body: V2Model.cancelDraftTransferBody,
      response: { 200: t.Void(), 404: t.Void(), 422: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Draft Transfers API'],
        summary: 'Cancel draft transfer',
        description:
          '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nCancels a draft transfer created via this API. Transitions the draft transfer to `declined` with\n`statusReason.code` set to `deleted-by-creator`.\n\nOnly draft transfers created via this API, and still in `pending-review`, can be cancelled this way. A\n`422` is returned if the initiator has already started approving it.\n\nIn test mode, this always returns a synthetic `declined` draft. See [Create draft\ntransfer](create-draft-transfer) for how to simulate `approved` and `declined` outcomes.',
        operationId: 'cancel-draft-transfer',
        security: [
          { advancedAccessToken: ['business-account-draft-transfers.write'] },
          { oAuth: ['business-account-draft-transfers.write'] },
        ],
      },
    },
  )
  .get('/v2/payouts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.listPayoutsQuery,
    headers: V2Model.listPayoutsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payouts API'],
      summary: 'List payouts',
      description:
        "Retrieve a list of all payouts for your organization, including payouts initiated automatically by the\nbalance's payout schedule and payouts requested via the API or dashboard.\n\nOnly payouts created on or after April 1st, 2026 are returned.\n\nThe results are paginated. Use the `from` query parameter together with `_links.next` to iterate through\nthe full result set.",
      operationId: 'list-payouts',
      security: [{ apiKey: [] }, { advancedAccessToken: ['payouts.read'] }],
    },
  })
  .post('/v2/payouts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.createPayoutHeaders,
    body: 'PayoutRequest',
    response: { 201: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payouts API'],
      summary: 'Create payout',
      description:
        "Request a payout from one of your balances to the balance's configured bank account.\n\nThe payout will be executed on the next scheduled business day. If no `amount` is specified, the full available\nbalance minus any configured balance reserve is paid out.\n\nOnce the payout is created with status `requested`, you can cancel it via the\n[Cancel payout](cancel-payout) endpoint, up until the payout moves to `initiated`.\n\nCreating a payout via the API automatically sets the balance's `transferFrequency` to `never`,\npausing any previously configured automatic settlement schedule. To resume automatic settlements,\nupdate the transfer frequency via the dashboard.\n\n### Webhooks\n\nSubscribe to the following webhook events to track payout status changes. See the\n[Webhook Subscriptions API](list-webhooks) for details on subscribing.\n\n| Event | Description |\n|---|---|\n| `payout.initiated` | The payout is being executed and funds are reserved. |\n| `payout.processing-at-bank` | The payout has been submitted to the bank. |\n| `payout.completed` | The payout has been sent to the destination bank account. |\n| `payout.canceled` | The payout was canceled via the API before being submitted to the bank. |\n| `payout.failed` | The payout failed after creation, including bank rejections and post-submission cancellations. |\n\n### Payout failure reasons\n\nA payout request may fail immediately if one of the following conditions applies:\n\n- A payout is already scheduled for the next business day for this balance.\n- The balance has insufficient funds.\n- The balance is not active.\n- Payouts are blocked for this organization.\n- The balance has queued refunds.\n- One of the organization's balances is below the negative balance threshold.\n- The payout destination (bank account) is invalid or not configured.",
      operationId: 'create-payout',
      security: [{ apiKey: [] }, { advancedAccessToken: ['payouts.write'] }],
    },
  })
  .get('/v2/payouts/:payoutId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPayoutParams,
    query: V2Model.getPayoutQuery,
    headers: V2Model.getPayoutHeaders,
    response: { 200: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payouts API'],
      summary: 'Get payout',
      description: 'Retrieve a single payout by its ID.',
      operationId: 'get-payout',
      security: [{ apiKey: [] }, { advancedAccessToken: ['payouts.read'] }],
    },
  })
  .delete('/v2/payouts/:payoutId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.cancelPayoutParams,
    query: V2Model.cancelPayoutQuery,
    headers: V2Model.cancelPayoutHeaders,
    response: { 200: t.Void(), 404: t.Void(), 409: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Payouts API'],
      summary: 'Cancel payout',
      description:
        'Cancel a payout. A payout can only be canceled while it has the status `requested`. Once the payout moves\nto `initiated`, it is too late to cancel.\n\nThe canceled payout object is returned with the status set to `canceled`.',
      operationId: 'cancel-payout',
      security: [{ apiKey: [] }, { advancedAccessToken: ['payouts.write'] }],
    },
  })
