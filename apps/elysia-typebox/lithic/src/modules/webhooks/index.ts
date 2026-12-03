import { Elysia, t } from 'elysia'
import {
  AchMethodAttributesSchema,
  Address2Schema,
  CardholderLiabilityEventSchema,
  Event2Schema,
  FinancialEvent2Schema,
  Individual2Schema,
  StablecoinMethodAttributesSchema,
  TransactionSeries2Schema,
  WireMethodAttributesSchema,
  WorkflowEventSchema,
  AccountFinancialAccountTypeSchema,
  AccountHolderCreatedSchema,
  AccountHolderDocumentUpdatedSchema,
  AccountHolderUpdatedSchema,
  AccountHolderVerificationSchema,
  AccountStandingSchema,
  AccountStateSchema,
  AccountTypeSchema,
  AddressMatchResultSchema,
  AmountSchema,
  AmountTotalsSchema,
  AmountDueSchema,
  AsaResponseSchema,
  AsaNetworkSpecificDataSchema,
  AsaNetworkSpecificDataMastercardSchema,
  AsaNetworkSpecificDataVisaSchema,
  AsaPosTerminalSchema,
  AsaRequestCardSchema,
  AsaRequestFleetInfoSchema,
  AsaRequestPosEntryModeSchema,
  AsaRequestStatusSchema,
  AuthRuleVersionIdSchema,
  AuthenticationSchema,
  AuthorizationSchema,
  AuthorizationChallengeSchema,
  AuthorizationChallengeEventSchema,
  AutoCollectionConfigurationResponseSchema,
  AvsSchema,
  BacktestReportSchema,
  BacktestResultsSchema,
  BacktestSimulationParametersSchema,
  BacktestStatsSchema,
  BacktestTokenSchema,
  BalanceUpdatedSchema,
  BalanceDetailsSchema,
  BalancesSchema,
  BankAccountApiResponseSchema,
  BaseTransactionSchema,
  BaseTransactionFieldsSchema,
  BookTransferTransactionSchema,
  BookTransferTransactionCreatedSchema,
  BookTransferTransactionUpdatedSchema,
  BookTransferCategorySchema,
  BookTransferDetailedResultsSchema,
  BookTransferEventSchema,
  BookTransferTypeSchema,
  CardAuthorizationChallengeResponseSchema,
  CardConvertedSchema,
  CardCreatedSchema,
  CardPinUpdatedSchema,
  CardReissuedSchema,
  CardRenewedSchema,
  CardShippedSchema,
  CardTransactionEnhancedDataCreatedSchema,
  CardTransactionEnhancedDataUpdatedSchema,
  CardTypeSchema,
  CardUpdatedSchema,
  CardTransactionSchema,
  CardholderLiabilityEventDataSchema,
  CardholderAuthenticationSchema,
  CategoryBalancesSchema,
  CategoryDetailsSchema,
  ChallengeSchema,
  ChallengeEventSchema,
  ClaimSchema,
  ClaimDocumentSchema,
  CommonDataSchema,
  ConvertedAmountSchema,
  CreditDetailsSchema,
  CurrencySchema,
  CustomerTokenizationDecisionSchema,
  DebitDetailsSchema,
  DeclineResultSchema,
  DetailedResultSchema,
  DetailedResultsSchema,
  DeviceSchema,
  DigitalWalletTokenMetadataSchema,
  DigitalWalletTokenizationApprovalRequestSchema,
  DigitalWalletTokenizationResultSchema,
  DigitalWalletTokenizationTwoFactorAuthenticationCodeSchema,
  DigitalWalletTokenizationTwoFactorAuthenticationCodeSentSchema,
  DigitalWalletTokenizationUpdatedSchema,
  DisputeSchema,
  DisputeEvidenceSchema,
  DisputeEvidenceUploadFailedSchema,
  DisputeUpdatedSchema,
  DisputeV1Schema,
  DisputedTransactionSchema,
  DocumentTypeSchema,
  DocumentUploadStatusSchema,
  EmbedDeviceDetailsSchema,
  EmbedSessionGeneratedSchema,
  EmbedViewedSchema,
  EnhancedDataSchema,
  ExternalBankAccountAddressSchema,
  ExternalPaymentCategorySchema,
  ExternalPaymentDirectionSchema,
  ExternalPaymentEventSchema,
  ExternalPaymentEventTypeSchema,
  ExternalPaymentResponseSchema,
  ExternalResourceSchema,
  ExternalResourceTypeSchema,
  FinancialAccountBalanceSchema,
  FinancialAccountCreditConfigSchema,
  FinancialAccountResponseSchema,
  FinancialAccountStatusSchema,
  FinancialAccountSubstatusSchema,
  FinancialEventDataSchema,
  FinancialAccountStateSchema,
  FleetSchema,
  FuelDataSchema,
  FuelTypeSchema,
  FuelUnitOfMeasureSchema,
  FundingEventResponseSchema,
  FundingEventSettlementSchema,
  FundingEventsCreatedWebhookSchema,
  InstanceFinancialAccountTypeSchema,
  InterestCalculationMethodSchema,
  InterestDetailsSchema,
  InternalAdjustmentEventSchema,
  InternalAdjustmentTransactionSchema,
  KybBusinessEntitySchema,
  LiabilityAllocationSchema,
  LineItemSchema,
  LoanTapeResponseSchema,
  ManagementOperationCategorySchema,
  ManagementOperationDirectionSchema,
  ManagementOperationEventSchema,
  ManagementOperationEventTypeSchema,
  ManagementOperationTransactionSchema,
  MastercardNetworkSpecificDataSchema,
  MerchantSchema,
  MerchantCurrencySchema,
  NameValidationResultSchema,
  NetworkInfoSchema,
  NetworkRiskScoreSchema,
  NetworkSpecificDataSchema,
  NetworkTotalSchema,
  OwnerTypeSchema,
  PaymentTransactionSchema,
  PaymentTransactionCreatedSchema,
  PaymentTransactionUpdatedSchema,
  PaymentAllocationSchema,
  PaymentDetailsSchema,
  PaymentEventSchema,
  PaymentEventTypeSchema,
  PayoffDetailsSchema,
  PeriodStateSchema,
  PosSchema,
  PosEntryModeSchema,
  PosTerminalSchema,
  RelatedAccountTokensSchema,
  RequiredDocumentSchema,
  RuleResultSchema,
  SearchableAccountTypesSchema,
  ServiceTypeSchema,
  ServiceLocationSchema,
  SettlementReportSchema,
  SettlementSummaryDetailsSchema,
  StatementResponseSchema,
  StatementTotalsSchema,
  StatementTypeSchema,
  StatementsCreatedWebhookSchema,
  TagsSchema,
  TaxDataSchema,
  TaxExemptIndicatorSchema,
  TfaMethodSchema,
  ThreeDsDecisioningSchema,
  TokenInfoSchema,
  TokenizationSchema,
  TokenizationApprovalRequestSchema,
  TokenizationDecisioningResponseSchema,
  TokenizationDeclineReasonSchema,
  TokenizationEventSchema,
  TokenizationEventOutcomeSchema,
  TokenizationRequestBaseSchema,
  TokenizationResultSchema,
  TokenizationRuleResultSchema,
  TokenizationTfaReasonSchema,
  TokenizationTwoFactorAuthenticationCodeSchema,
  TokenizationTwoFactorAuthenticationCodeSentSchema,
  TokenizationUpdatedSchema,
  TransactionAmountsSchema,
  TransactionCategorySchema,
  TransactionEventSchema,
  TransactionEventAmountsSchema,
  TransactionMerchantSchema,
  TransactionResultSchema,
  TransactionSeriesSchema,
  TransactionStatusSchema,
  TransferTypeSchema,
  UploadConstraints2Schema,
  VerificationMethodSchema,
  VerificationStateSchema,
  VisaNetworkSpecificDataSchema,
  WalletDecisioningInfoSchema,
  WirePartyDetailsSchema,
  WorkflowEventDataSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AchMethodAttributes: AchMethodAttributesSchema,
    Address2: Address2Schema,
    CardholderLiabilityEvent: CardholderLiabilityEventSchema,
    Event2: Event2Schema,
    FinancialEvent2: FinancialEvent2Schema,
    Individual2: Individual2Schema,
    StablecoinMethodAttributes: StablecoinMethodAttributesSchema,
    TransactionSeries2: TransactionSeries2Schema,
    WireMethodAttributes: WireMethodAttributesSchema,
    WorkflowEvent: WorkflowEventSchema,
    AccountFinancialAccountType: AccountFinancialAccountTypeSchema,
    AccountHolderCreated: AccountHolderCreatedSchema,
    AccountHolderDocumentUpdated: AccountHolderDocumentUpdatedSchema,
    AccountHolderUpdated: AccountHolderUpdatedSchema,
    AccountHolderVerification: AccountHolderVerificationSchema,
    AccountStanding: AccountStandingSchema,
    AccountState: AccountStateSchema,
    AccountType: AccountTypeSchema,
    AddressMatchResult: AddressMatchResultSchema,
    Amount: AmountSchema,
    AmountTotals: AmountTotalsSchema,
    AmountDue: AmountDueSchema,
    AsaResponse: AsaResponseSchema,
    AsaNetworkSpecificData: AsaNetworkSpecificDataSchema,
    AsaNetworkSpecificDataMastercard: AsaNetworkSpecificDataMastercardSchema,
    AsaNetworkSpecificDataVisa: AsaNetworkSpecificDataVisaSchema,
    AsaPosTerminal: AsaPosTerminalSchema,
    AsaRequestCard: AsaRequestCardSchema,
    AsaRequestFleetInfo: AsaRequestFleetInfoSchema,
    AsaRequestPosEntryMode: AsaRequestPosEntryModeSchema,
    AsaRequestStatus: AsaRequestStatusSchema,
    AuthRuleVersionId: AuthRuleVersionIdSchema,
    Authentication: AuthenticationSchema,
    Authorization: AuthorizationSchema,
    AuthorizationChallenge: AuthorizationChallengeSchema,
    AuthorizationChallengeEvent: AuthorizationChallengeEventSchema,
    AutoCollectionConfigurationResponse: AutoCollectionConfigurationResponseSchema,
    Avs: AvsSchema,
    BacktestReport: BacktestReportSchema,
    BacktestResults: BacktestResultsSchema,
    BacktestSimulationParameters: BacktestSimulationParametersSchema,
    BacktestStats: BacktestStatsSchema,
    BacktestToken: BacktestTokenSchema,
    BalanceUpdated: BalanceUpdatedSchema,
    BalanceDetails: BalanceDetailsSchema,
    Balances: BalancesSchema,
    BankAccountApiResponse: BankAccountApiResponseSchema,
    BaseTransaction: BaseTransactionSchema,
    BaseTransactionFields: BaseTransactionFieldsSchema,
    BookTransferTransaction: BookTransferTransactionSchema,
    BookTransferTransactionCreated: BookTransferTransactionCreatedSchema,
    BookTransferTransactionUpdated: BookTransferTransactionUpdatedSchema,
    BookTransferCategory: BookTransferCategorySchema,
    BookTransferDetailedResults: BookTransferDetailedResultsSchema,
    BookTransferEvent: BookTransferEventSchema,
    BookTransferType: BookTransferTypeSchema,
    CardAuthorizationChallengeResponse: CardAuthorizationChallengeResponseSchema,
    CardConverted: CardConvertedSchema,
    CardCreated: CardCreatedSchema,
    CardPinUpdated: CardPinUpdatedSchema,
    CardReissued: CardReissuedSchema,
    CardRenewed: CardRenewedSchema,
    CardShipped: CardShippedSchema,
    CardTransactionEnhancedDataCreated: CardTransactionEnhancedDataCreatedSchema,
    CardTransactionEnhancedDataUpdated: CardTransactionEnhancedDataUpdatedSchema,
    CardType: CardTypeSchema,
    CardUpdated: CardUpdatedSchema,
    CardTransaction: CardTransactionSchema,
    CardholderLiabilityEventData: CardholderLiabilityEventDataSchema,
    CardholderAuthentication: CardholderAuthenticationSchema,
    CategoryBalances: CategoryBalancesSchema,
    CategoryDetails: CategoryDetailsSchema,
    Challenge: ChallengeSchema,
    ChallengeEvent: ChallengeEventSchema,
    Claim: ClaimSchema,
    ClaimDocument: ClaimDocumentSchema,
    CommonData: CommonDataSchema,
    ConvertedAmount: ConvertedAmountSchema,
    CreditDetails: CreditDetailsSchema,
    Currency: CurrencySchema,
    CustomerTokenizationDecision: CustomerTokenizationDecisionSchema,
    DebitDetails: DebitDetailsSchema,
    DeclineResult: DeclineResultSchema,
    DetailedResult: DetailedResultSchema,
    DetailedResults: DetailedResultsSchema,
    Device: DeviceSchema,
    DigitalWalletTokenMetadata: DigitalWalletTokenMetadataSchema,
    DigitalWalletTokenizationApprovalRequest: DigitalWalletTokenizationApprovalRequestSchema,
    DigitalWalletTokenizationResult: DigitalWalletTokenizationResultSchema,
    DigitalWalletTokenizationTwoFactorAuthenticationCode:
      DigitalWalletTokenizationTwoFactorAuthenticationCodeSchema,
    DigitalWalletTokenizationTwoFactorAuthenticationCodeSent:
      DigitalWalletTokenizationTwoFactorAuthenticationCodeSentSchema,
    DigitalWalletTokenizationUpdated: DigitalWalletTokenizationUpdatedSchema,
    Dispute: DisputeSchema,
    DisputeEvidence: DisputeEvidenceSchema,
    DisputeEvidenceUploadFailed: DisputeEvidenceUploadFailedSchema,
    DisputeUpdated: DisputeUpdatedSchema,
    DisputeV1: DisputeV1Schema,
    DisputedTransaction: DisputedTransactionSchema,
    DocumentType: DocumentTypeSchema,
    DocumentUploadStatus: DocumentUploadStatusSchema,
    EmbedDeviceDetails: EmbedDeviceDetailsSchema,
    EmbedSessionGenerated: EmbedSessionGeneratedSchema,
    EmbedViewed: EmbedViewedSchema,
    EnhancedData: EnhancedDataSchema,
    ExternalBankAccountAddress: ExternalBankAccountAddressSchema,
    ExternalPaymentCategory: ExternalPaymentCategorySchema,
    ExternalPaymentDirection: ExternalPaymentDirectionSchema,
    ExternalPaymentEvent: ExternalPaymentEventSchema,
    ExternalPaymentEventType: ExternalPaymentEventTypeSchema,
    ExternalPaymentResponse: ExternalPaymentResponseSchema,
    ExternalResource: ExternalResourceSchema,
    ExternalResourceType: ExternalResourceTypeSchema,
    FinancialAccountBalance: FinancialAccountBalanceSchema,
    FinancialAccountCreditConfig: FinancialAccountCreditConfigSchema,
    FinancialAccountResponse: FinancialAccountResponseSchema,
    FinancialAccountStatus: FinancialAccountStatusSchema,
    FinancialAccountSubstatus: FinancialAccountSubstatusSchema,
    FinancialEventData: FinancialEventDataSchema,
    FinancialAccountState: FinancialAccountStateSchema,
    Fleet: FleetSchema,
    FuelData: FuelDataSchema,
    FuelType: FuelTypeSchema,
    FuelUnitOfMeasure: FuelUnitOfMeasureSchema,
    FundingEventResponse: FundingEventResponseSchema,
    FundingEventSettlement: FundingEventSettlementSchema,
    FundingEventsCreatedWebhook: FundingEventsCreatedWebhookSchema,
    InstanceFinancialAccountType: InstanceFinancialAccountTypeSchema,
    InterestCalculationMethod: InterestCalculationMethodSchema,
    InterestDetails: InterestDetailsSchema,
    InternalAdjustmentEvent: InternalAdjustmentEventSchema,
    InternalAdjustmentTransaction: InternalAdjustmentTransactionSchema,
    KybBusinessEntity: KybBusinessEntitySchema,
    LiabilityAllocation: LiabilityAllocationSchema,
    LineItem: LineItemSchema,
    LoanTapeResponse: LoanTapeResponseSchema,
    ManagementOperationCategory: ManagementOperationCategorySchema,
    ManagementOperationDirection: ManagementOperationDirectionSchema,
    ManagementOperationEvent: ManagementOperationEventSchema,
    ManagementOperationEventType: ManagementOperationEventTypeSchema,
    ManagementOperationTransaction: ManagementOperationTransactionSchema,
    MastercardNetworkSpecificData: MastercardNetworkSpecificDataSchema,
    Merchant: MerchantSchema,
    MerchantCurrency: MerchantCurrencySchema,
    NameValidationResult: NameValidationResultSchema,
    NetworkInfo: NetworkInfoSchema,
    NetworkRiskScore: NetworkRiskScoreSchema,
    NetworkSpecificData: NetworkSpecificDataSchema,
    NetworkTotal: NetworkTotalSchema,
    OwnerType: OwnerTypeSchema,
    PaymentTransaction: PaymentTransactionSchema,
    PaymentTransactionCreated: PaymentTransactionCreatedSchema,
    PaymentTransactionUpdated: PaymentTransactionUpdatedSchema,
    PaymentAllocation: PaymentAllocationSchema,
    PaymentDetails: PaymentDetailsSchema,
    PaymentEvent: PaymentEventSchema,
    PaymentEventType: PaymentEventTypeSchema,
    PayoffDetails: PayoffDetailsSchema,
    PeriodState: PeriodStateSchema,
    Pos: PosSchema,
    PosEntryMode: PosEntryModeSchema,
    PosTerminal: PosTerminalSchema,
    RelatedAccountTokens: RelatedAccountTokensSchema,
    RequiredDocument: RequiredDocumentSchema,
    RuleResult: RuleResultSchema,
    SearchableAccountTypes: SearchableAccountTypesSchema,
    ServiceType: ServiceTypeSchema,
    ServiceLocation: ServiceLocationSchema,
    SettlementReport: SettlementReportSchema,
    SettlementSummaryDetails: SettlementSummaryDetailsSchema,
    StatementResponse: StatementResponseSchema,
    StatementTotals: StatementTotalsSchema,
    StatementType: StatementTypeSchema,
    StatementsCreatedWebhook: StatementsCreatedWebhookSchema,
    Tags: TagsSchema,
    TaxData: TaxDataSchema,
    TaxExemptIndicator: TaxExemptIndicatorSchema,
    TfaMethod: TfaMethodSchema,
    ThreeDsDecisioning: ThreeDsDecisioningSchema,
    TokenInfo: TokenInfoSchema,
    Tokenization: TokenizationSchema,
    TokenizationApprovalRequest: TokenizationApprovalRequestSchema,
    TokenizationDecisioningResponse: TokenizationDecisioningResponseSchema,
    TokenizationDeclineReason: TokenizationDeclineReasonSchema,
    TokenizationEvent: TokenizationEventSchema,
    TokenizationEventOutcome: TokenizationEventOutcomeSchema,
    TokenizationRequestBase: TokenizationRequestBaseSchema,
    TokenizationResult: TokenizationResultSchema,
    TokenizationRuleResult: TokenizationRuleResultSchema,
    TokenizationTfaReason: TokenizationTfaReasonSchema,
    TokenizationTwoFactorAuthenticationCode: TokenizationTwoFactorAuthenticationCodeSchema,
    TokenizationTwoFactorAuthenticationCodeSent: TokenizationTwoFactorAuthenticationCodeSentSchema,
    TokenizationUpdated: TokenizationUpdatedSchema,
    TransactionAmounts: TransactionAmountsSchema,
    TransactionCategory: TransactionCategorySchema,
    TransactionEvent: TransactionEventSchema,
    TransactionEventAmounts: TransactionEventAmountsSchema,
    TransactionMerchant: TransactionMerchantSchema,
    TransactionResult: TransactionResultSchema,
    TransactionSeries: TransactionSeriesSchema,
    TransactionStatus: TransactionStatusSchema,
    TransferType: TransferTypeSchema,
    UploadConstraints2: UploadConstraints2Schema,
    VerificationMethod: VerificationMethodSchema,
    VerificationState: VerificationStateSchema,
    VisaNetworkSpecificData: VisaNetworkSpecificDataSchema,
    WalletDecisioningInfo: WalletDecisioningInfoSchema,
    WirePartyDetails: WirePartyDetailsSchema,
    WorkflowEventData: WorkflowEventDataSchema,
  })
  .post('/webhooks/account_holder.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.accountHolderCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'account_holder.created',
      description: 'Occurs when a new account_holder is created.',
      operationId: 'accountHolderCreatedWebhook',
    },
  })
  .post('/webhooks/account_holder.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.accountHolderUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'account_holder.updated',
      description: 'Occurs when an account_holder is updated.',
      operationId: 'accountHolderUpdatedWebhook',
    },
  })
  .post('/webhooks/account_holder.verification', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.accountHolderVerificationWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'account_holder.verification',
      description: "Occurs when an asynchronous account_holder's verification is completed.",
      operationId: 'accountHolderVerificationWebhook',
    },
  })
  .post('/webhooks/account_holder_document.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.accountHolderDocumentUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'account_holder_document.updated',
      description: "Occurs when an account holder's document upload status has been updated.",
      operationId: 'accountHolderDocumentUpdatedWebhook',
    },
  })
  .post('/webhooks/card_authorization.approval_request', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.cardAuthorizationApprovalRequestWebhookHeaders,
    body: WebhooksModel.cardAuthorizationApprovalRequestWebhookBody,
    response: { 200: 'AsaResponse', '5XX': t.Void() },
    detail: {
      tags: ['Auth Stream Access (ASA)'],
      summary: 'Auth Stream Access Request',
      description: 'Auth Stream Access Request',
      operationId: 'cardAuthorizationApprovalRequestWebhook',
    },
  })
  .post('/webhooks/card_authorization.challenge', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardAuthorizationChallengeWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card_authorization.challenge',
      description:
        'Occurs when an Out of Band challenge is issued during card authorization. The card program should issue its own challenge to the cardholder and then respond via [/v1/card_authorizations/{event_token}/challenge_response](https://docs.lithic.com/reference/respondtoauthorizationchallenge).',
      operationId: 'cardAuthorizationChallengeWebhook',
    },
  })
  .post('/webhooks/card_authorization.challenge_response', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardAuthorizationChallengeResponseWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card_authorization.challenge_response',
      description: 'Occurs when a cardholder responds to a challenge during card authorization.',
      operationId: 'cardAuthorizationChallengeResponseWebhook',
    },
  })
  .post('/webhooks/auth_rules.backtest_report.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.authRulesBacktestReportCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'auth_rules.backtest_report.created',
      description: 'Auth Rules backtest report created.',
      operationId: 'authRulesBacktestReportCreatedWebhook',
    },
  })
  .post('/webhooks/balance.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.balanceUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'balance.updated',
      description: 'Financial Account Balance Update',
      operationId: 'balanceUpdatedWebhook',
    },
  })
  .post('/webhooks/book_transfer_transaction.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.bookTransferTransactionCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'book_transfer_transaction.created',
      description: 'Occurs when a book transfer transaction is created.',
      operationId: 'bookTransferTransactionCreatedWebhook',
    },
  })
  .post('/webhooks/book_transfer_transaction.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.bookTransferTransactionUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'book_transfer_transaction.updated',
      description: 'Occurs when a book transfer transaction is updated.',
      operationId: 'bookTransferTransactionUpdatedWebhook',
    },
  })
  .post('/webhooks/card.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card.created',
      description: 'Occurs when a new card is created.',
      operationId: 'cardCreatedWebhook',
    },
  })
  .post('/webhooks/card.converted', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardConvertedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card.converted',
      description: 'Occurs when a card is converted from virtual to physical cards.',
      operationId: 'cardConvertedWebhook',
    },
  })
  .post('/webhooks/card.pin_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardPinUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card.pin_updated',
      description:
        "Occurs when a card's PIN is set, changed, unblocked, or blocked due to excessive incorrect PIN attempts.",
      operationId: 'cardPinUpdatedWebhook',
    },
  })
  .post('/webhooks/card.renewed', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardRenewedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card.renewed',
      description: 'Occurs when a card is renewed.',
      operationId: 'cardRenewedWebhook',
    },
  })
  .post('/webhooks/card.reissued', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardReissuedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card.reissued',
      description: 'Occurs when a card is reissued.',
      operationId: 'cardReissuedWebhook',
    },
  })
  .post('/webhooks/card.shipped', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardShippedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card.shipped',
      description: 'Occurs when a card is shipped.',
      operationId: 'cardShippedWebhook',
    },
  })
  .post('/webhooks/card.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card.updated',
      description: 'Occurs when a card is updated.',
      operationId: 'cardUpdatedWebhook',
    },
  })
  .post('/webhooks/card_transaction.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardTransactionUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card_transaction.updated',
      description: 'Occurs when a card transaction happens.',
      operationId: 'cardTransactionUpdatedWebhook',
    },
  })
  .post('/webhooks/card_transaction.enhanced_data.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardTransactionEnhancedDataCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card_transaction.enhanced_data.created',
      description:
        'Occurs when L2/L3 enhanced commercial data is processed for a transaction event.',
      operationId: 'cardTransactionEnhancedDataCreatedWebhook',
    },
  })
  .post('/webhooks/card_transaction.enhanced_data.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.cardTransactionEnhancedDataUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'card_transaction.enhanced_data.updated',
      description:
        'Occurs when L2/L3 enhanced commercial data is reprocessed for a transaction event.',
      operationId: 'cardTransactionEnhancedDataUpdatedWebhook',
    },
  })
  .post('/webhooks/claim.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.claimCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'claim.created',
      description: 'Occurs when a dispute intake claim is created.',
      operationId: 'claimCreatedWebhook',
    },
  })
  .post('/webhooks/claim.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.claimUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'claim.updated',
      description:
        'Occurs when a dispute intake claim is updated, such as a status change or a change to its outstanding requirements.',
      operationId: 'claimUpdatedWebhook',
    },
  })
  .post('/webhooks/claim_document.uploaded', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.claimDocumentUploadedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'claim_document.uploaded',
      description: 'Occurs when a claim document is uploaded and begins validation.',
      operationId: 'claimDocumentUploadedWebhook',
    },
  })
  .post('/webhooks/claim_document.accepted', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.claimDocumentAcceptedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'claim_document.accepted',
      description: 'Occurs when a claim document passes validation and is accepted.',
      operationId: 'claimDocumentAcceptedWebhook',
    },
  })
  .post('/webhooks/claim_document.rejected', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.claimDocumentRejectedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'claim_document.rejected',
      description: 'Occurs when a claim document fails validation and is rejected.',
      operationId: 'claimDocumentRejectedWebhook',
    },
  })
  .post('/webhooks/digital_wallet.tokenization_approval_request', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.digitalWalletTokenizationApprovalRequestWebhookHeaders,
    body: 'DigitalWalletTokenizationApprovalRequest',
    response: { 200: 'TokenizationDecisioningResponse' },
    detail: {
      tags: ['Tokenization'],
      summary: 'Tokenization Decisioning Request',
      description:
        'Tokenization Customer Decisioning Request. Use `tokenization.approval_request` for notification webhooks.',
      operationId: 'digitalWalletTokenizationApprovalRequestWebhook',
    },
  })
  .post('/webhooks/digital_wallet.tokenization_result', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.digitalWalletTokenizationResultWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'digital_wallet.tokenization_result',
      description:
        'Occurs when a tokenization request succeeded or failed.\n\nThis event will be deprecated in the future. We recommend using `tokenization.result` instead.',
      operationId: 'digitalWalletTokenizationResultWebhook',
    },
  })
  .post('/webhooks/digital_wallet.tokenization_two_factor_authentication_code', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.digitalWalletTokenizationTwoFactorAuthenticationCodeWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'digital_wallet.tokenization_two_factor_authentication_code',
      description:
        'Occurs when a tokenization request 2FA code is sent to the Lithic customer for self serve delivery.\n\nThis event will be deprecated in the future. We recommend using `tokenization.two_factor_authentication_code` instead.',
      operationId: 'digitalWalletTokenizationTwoFactorAuthenticationCodeWebhook',
    },
  })
  .post(
    '/webhooks/digital_wallet.tokenization_two_factor_authentication_code_sent',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: WebhooksModel.digitalWalletTokenizationTwoFactorAuthenticationCodeSentWebhookBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Event Types'],
        summary: 'digital_wallet.tokenization_two_factor_authentication_code_sent',
        description:
          'Occurs when a tokenization request 2FA code is sent to our downstream messaging providers for delivery.\n\nThis event will be deprecated in the future. We recommend using `tokenization.two_factor_authentication_code_sent` instead.',
        operationId: 'digitalWalletTokenizationTwoFactorAuthenticationCodeSentWebhook',
      },
    },
  )
  .post('/webhooks/digital_wallet.tokenization_updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.digitalWalletTokenizationUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'digital_wallet.tokenization_updated',
      description:
        "Occurs when a tokenization's status has changed.\n\nThis event will be deprecated in the future. We recommend using `tokenization.updated` instead.",
      operationId: 'digitalWalletTokenizationUpdatedWebhook',
    },
  })
  .post('/webhooks/dispute.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.disputeUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'dispute.updated',
      description:
        'Occurs when a dispute filed through the Chargebacks API (`/v1/disputes`) is created or updated.\n\nThis event is not emitted for Managed Disputes. Use `dispute_transaction.created` and `dispute_transaction.updated` instead.',
      operationId: 'disputeUpdatedWebhook',
    },
  })
  .post('/webhooks/dispute_evidence.upload_failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.disputeEvidenceUploadFailedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'dispute_evidence.upload_failed',
      description:
        'Occurs when an evidence upload fails for a dispute filed through the Chargebacks API (`/v1/disputes`).\n\nThis event is not emitted for Managed Disputes.',
      operationId: 'disputeEvidenceUploadFailedWebhook',
    },
  })
  .post('/webhooks/embed.session_generated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.embedSessionGeneratedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'embed.session_generated',
      description: 'Occurs when a card embed session is successfully generated.',
      operationId: 'embedSessionGeneratedWebhook',
    },
  })
  .post('/webhooks/embed.viewed', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.embedViewedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'embed.viewed',
      description: 'Occurs when a card detail is successfully revealed through an embed.',
      operationId: 'embedViewedWebhook',
    },
  })
  .post('/webhooks/external_bank_account.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.externalBankAccountCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'external_bank_account.created',
      description: 'Occurs when an external bank account is created.',
      operationId: 'externalBankAccountCreatedWebhook',
    },
  })
  .post('/webhooks/external_bank_account.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.externalBankAccountUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'external_bank_account.updated',
      description: 'Occurs when an external bank account is updated.',
      operationId: 'externalBankAccountUpdatedWebhook',
    },
  })
  .post('/webhooks/external_payment.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.externalPaymentCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'external_payment.created',
      description: 'Occurs when an external payment is created.',
      operationId: 'externalPaymentCreatedWebhook',
    },
  })
  .post('/webhooks/external_payment.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.externalPaymentUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'external_payment.updated',
      description: 'Occurs when an external payment is updated.',
      operationId: 'externalPaymentUpdatedWebhook',
    },
  })
  .post('/webhooks/financial_account.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.financialAccountCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'financial_account.created',
      description: 'Occurs when a financial account is created.',
      operationId: 'financialAccountCreatedWebhook',
    },
  })
  .post('/webhooks/financial_account.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.financialAccountUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'financial_account.updated',
      description: 'Occurs when a financial account is updated.',
      operationId: 'financialAccountUpdatedWebhook',
    },
  })
  .post('/webhooks/funding_event.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.fundingEventCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'funding_event.created',
      description: 'Occurs when a funding event is created.',
      operationId: 'fundingEventCreatedWebhook',
    },
  })
  .post('/webhooks/loan_tape.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.loanTapeCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'loan_tape.created',
      description: 'Occurs when a loan tape is created.',
      operationId: 'loanTapeCreatedWebhook',
    },
  })
  .post('/webhooks/loan_tape.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.loanTapeUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'loan_tape.updated',
      description: 'Occurs when a loan tape is updated.',
      operationId: 'loanTapeUpdatedWebhook',
    },
  })
  .post('/webhooks/management_operation.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.managementOperationCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'management_operation.created',
      description: 'Occurs when an management operation is created.',
      operationId: 'managementOperationCreatedWebhook',
    },
  })
  .post('/webhooks/management_operation.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.managementOperationUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'management_operation.updated',
      description: 'Occurs when an management operation is updated.',
      operationId: 'managementOperationUpdatedWebhook',
    },
  })
  .post('/webhooks/internal_transaction.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.internalTransactionCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'internal_transaction.created',
      description: 'Occurs when an internal adjustment is created.',
      operationId: 'internalTransactionCreatedWebhook',
    },
  })
  .post('/webhooks/internal_transaction.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.internalTransactionUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'internal_transaction.updated',
      description: 'Occurs when an internal adjustment is updated.',
      operationId: 'internalTransactionUpdatedWebhook',
    },
  })
  .post('/webhooks/network_total.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.networkTotalCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'network_total.created',
      description: 'Occurs when a network total is created.',
      operationId: 'networkTotalCreatedWebhook',
    },
  })
  .post('/webhooks/network_total.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.networkTotalUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'network_total.updated',
      description: 'Occurs when a network total is updated.',
      operationId: 'networkTotalUpdatedWebhook',
    },
  })
  .post('/webhooks/payment_transaction.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.paymentTransactionCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'payment_transaction.created',
      description: 'Occurs when a payment transaction is created.',
      operationId: 'paymentTransactionCreatedWebhook',
    },
  })
  .post('/webhooks/payment_transaction.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.paymentTransactionUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'payment_transaction.updated',
      description: 'Occurs when a payment transaction is updated.',
      operationId: 'paymentTransactionUpdatedWebhook',
    },
  })
  .post('/webhooks/settlement_report.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.settlementReportUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'settlement_report.updated',
      description: 'Occurs when a settlement report is created or updated.',
      operationId: 'settlementReportUpdatedWebhook',
    },
  })
  .post('/webhooks/statements.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.statementsCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'statements.created',
      description: 'Occurs when a statement has been created.',
      operationId: 'statementsCreatedWebhook',
    },
  })
  .post('/webhooks/three_ds_authentication.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.threeDsAuthenticationCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'three_ds_authentication.created',
      description: 'Occurs when a 3DS authentication is created.',
      operationId: 'threeDsAuthenticationCreatedWebhook',
    },
  })
  .post('/webhooks/three_ds_authentication.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.threeDsAuthenticationUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'three_ds_authentication.updated',
      description: 'Occurs when a 3DS authentication is updated (eg. challenge is completed).',
      operationId: 'threeDsAuthenticationUpdatedWebhook',
    },
  })
  .post('/webhooks/three_ds_authentication.challenge', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.threeDsAuthenticationChallengeWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'three_ds_authentication.challenge',
      description:
        'The `three_ds_authentication.challenge` event. Upon receiving this request, the Card Program should issue its own challenge to the cardholder. After a cardholder challenge is successfully completed, the Card Program needs to respond back to Lithic by call to [/v1/three_ds_decisioning/challenge_response](https://docs.lithic.com/reference/postthreedschallengeresponse). Then the cardholder must navigate back to the merchant checkout flow to complete the transaction. Some merchants will include an `app_requestor_url` for app-based purchases; Lithic recommends triggering a redirect to that URL after the cardholder completes an app-based challenge.',
      operationId: 'threeDsAuthenticationChallengeWebhook',
    },
  })
  .post('/webhooks/tokenization.approval_request', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.tokenizationApprovalRequestWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'tokenization.approval_request',
      description: 'Occurs when a tokenization approval request is made.',
      operationId: 'tokenizationApprovalRequestWebhook',
    },
  })
  .post('/webhooks/tokenization.result', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.tokenizationResultWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'tokenization.result',
      description: 'Occurs when a tokenization request succeeded or failed.',
      operationId: 'tokenizationResultWebhook',
    },
  })
  .post('/webhooks/tokenization.two_factor_authentication_code', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.tokenizationTwoFactorAuthenticationCodeWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'tokenization.two_factor_authentication_code',
      description:
        'Occurs when a tokenization request 2FA code is sent to the Lithic customer for self serve delivery.',
      operationId: 'tokenizationTwoFactorAuthenticationCodeWebhook',
    },
  })
  .post('/webhooks/tokenization.two_factor_authentication_code_sent', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.tokenizationTwoFactorAuthenticationCodeSentWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'tokenization.two_factor_authentication_code_sent',
      description:
        'Occurs when a tokenization request 2FA code is sent to our downstream messaging providers for delivery.',
      operationId: 'tokenizationTwoFactorAuthenticationCodeSentWebhook',
    },
  })
  .post('/webhooks/tokenization.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.tokenizationUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'tokenization.updated',
      description: "Occurs when a tokenization's status has changed.",
      operationId: 'tokenizationUpdatedWebhook',
    },
  })
  .post('/webhooks/three_ds_authentication.approval_request', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.threeDsAuthenticationApprovalRequestWebhookBody,
    response: { 200: 'ThreeDsDecisioning' },
    detail: {
      tags: ['3DS'],
      summary: '3DS Decisioning Request',
      description:
        'Webhook for Card Programs to decision on 3DS Authentication Request. See https://docs.lithic.com/docs/3ds-decisioning for more details.',
      operationId: 'threeDsAuthenticationApprovalRequestWebhook',
    },
  })
  .post('/webhooks/dispute_transaction.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.disputeTransactionCreatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'dispute_transaction.created',
      description: 'Occurs when a new dispute transaction is created for a Managed Disputes case.',
      operationId: 'disputeTransactionCreatedWebhook',
    },
  })
  .post('/webhooks/dispute_transaction.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.disputeTransactionUpdatedWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Event Types'],
      summary: 'dispute_transaction.updated',
      description: 'Occurs when a dispute transaction for a Managed Disputes case is updated.',
      operationId: 'disputeTransactionUpdatedWebhook',
    },
  })
