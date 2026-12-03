import { Elysia, t } from 'elysia'
import {
  AccountConfigurationSchema,
  AccountHolderSchema,
  AccountHolderBusinessResponseSchema,
  AccountHolderIndividualResponseSchema,
  AccountHolderVerificationApplicationSchema,
  AccountSpendLimitsSchema,
  AchMethodAttributesSchema,
  AddressSchema,
  Address2Schema,
  AppleWebPushProvisioningResponseSchema,
  BusinessEntitySchema,
  CardProgramSchema,
  CardSpendLimitsSchema,
  CardTransaction2Schema,
  CarrierSchema,
  CreateFinancialAccountRequestSchema,
  CreatePaymentRequestSchema,
  CreateStablecoinPaymentRequestSchema,
  DigitalCardArtSchema,
  EnhancedDataListResponseSchema,
  Error2Schema,
  EventSchema,
  EventSubscriptionSchema,
  GoogleWebPushProvisioningResponseSchema,
  IndividualSchema,
  Individual2Schema,
  KybSchema,
  KybDelegatedSchema,
  KybDelegatedBusinessEntitySchema,
  KybDelegatedIndividualSchema,
  KybIndividualSchema,
  KycSchema,
  KycExemptSchema,
  KycIndividualSchema,
  MessageAttemptSchema,
  NetworkProgramSchema,
  PaymentMethodRequestAttributesSchema,
  PostPaymentResponseSchema,
  RetryPaymentRequestSchema,
  SettlementDetailSchema,
  ShippingAddressSchema,
  StablecoinMethodAttributesSchema,
  TransferSchema,
  UpdateFinancialAccountRequestSchema,
  WebPushProvisioningResponseSchema,
  WebPushProvisioningResponseHeaderSchema,
  WebPushProvisioningResponseJwsSchema,
  WireMethodAttributesSchema,
  AccountFinancialAccountTypeSchema,
  AccountHolderResponseSchema,
  AccountStandingSchema,
  AccountStateSchema,
  AccountTypeSchema,
  AccountTypeExternalSchema,
  AddCommentRequestSchema,
  AddressPatchSchema,
  AddressMatchResultSchema,
  AmountTotalsSchema,
  AmountDueSchema,
  AuthenticationSchema,
  AutoCollectionConfigurationRequestSchema,
  AutoCollectionConfigurationResponseSchema,
  AvsSchema,
  BalanceSchema,
  BalanceDetailsSchema,
  BalancesSchema,
  BankAccountApiResponseSchema,
  BankAccountsApiResponseSchema,
  BankVerifiedCreateBankAccountApiRequestSchema,
  BankVerifiedVerificationMethodSchema,
  BaseTransactionResponseSchema,
  BaseTransactionsResponseSchema,
  BaseTransactionSchema,
  BaseTransactionFieldsSchema,
  BlockchainRecipientSchema,
  BlockchainRecipientRequestSchema,
  BookTransferTransactionSchema,
  BookTransferCategorySchema,
  BookTransferDetailedResultsSchema,
  BookTransferEventSchema,
  BookTransferTypeSchema,
  BulkOrderResponseSchema,
  CardCaseTransactionSchema,
  CardTransactionSchema,
  CardholderAuthenticationSchema,
  CaseActivitySchema,
  CaseActivityTypeSchema,
  CaseCardSchema,
  CaseEntitySchema,
  CaseStatusSchema,
  CaseTransactionSchema,
  CategoryBalancesSchema,
  CategoryDetailsSchema,
  CategoryTierSchema,
  ChallengeResponseSchema,
  ChallengeResponseUnprocessableSchema,
  CommonDataSchema,
  CreateBulkOrderRequestSchema,
  CreateEmbedSessionRequestSchema,
  CreateEntityRequestSchema,
  CreateEntityResponseSchema,
  CreateFileRequestSchema,
  CreatePaymentCredentialsRequestSchema,
  CreatePaymentCredentialsResponseSchema,
  CreateQueueRequestSchema,
  CreateTokenizationRequestSchema,
  CreateBookTransferRequestSchema,
  CreateCryptoAddressErrorResponseSchema,
  CreateCryptoAddressErrorResponseContextSchema,
  CreateExternalBankAccountErrorResponseSchema,
  CreateExternalBankAccountErrorResponseContextSchema,
  CreateExternalPaymentRequestSchema,
  CreateHoldRequestSchema,
  CreateManagementOperationEventTypeSchema,
  CreateManagementOperationPublicRequestSchema,
  CreditDetailsSchema,
  CurrencySchema,
  DebitDetailsSchema,
  DeclineResultSchema,
  DetailedResultSchema,
  DetailedResultsSchema,
  DirectionalLimitsSchema,
  DisputeEvidenceSchema,
  DisputeV1Schema,
  DocumentSchema,
  DocumentTypeSchema,
  DocumentUploadStatusSchema,
  DocumentUploadStatusReasonsSchema,
  EditCommentRequestSchema,
  EmbedSessionResponseSchema,
  EnhancedDataSchema,
  EntityResponseSchema,
  EntityStatusSchema,
  EntityTypeSchema,
  EntityType2Schema,
  ErrorSchema,
  EventTypeSchema,
  ExtendedCreditSchema,
  ExternalBankAccountAddressSchema,
  ExternalPaymentActionRequestSchema,
  ExternalPaymentActionWithProgressToRequestSchema,
  ExternalPaymentCategorySchema,
  ExternalPaymentDirectionSchema,
  ExternalPaymentEventSchema,
  ExternalPaymentEventTypeSchema,
  ExternalPaymentProgressToSchema,
  ExternalPaymentResponseSchema,
  ExternalPaymentsResponseSchema,
  ExternalResourceSchema,
  ExternalResourceTypeSchema,
  ExternallyVerifiedCreateBankAccountApiRequestSchema,
  ExternallyVerifiedVerificationMethodSchema,
  FileSchema,
  FileStatusSchema,
  FinancialAccountBalanceSchema,
  FinancialAccountCreditConfigSchema,
  FinancialAccountCreditConfigRequestSchema,
  FinancialAccountCreditConfigResponseSchema,
  FinancialAccountResponseSchema,
  FinancialAccountStatusSchema,
  FinancialAccountSubstatusSchema,
  FinancialAccountTransactionSchema,
  FinancialAccountsResponseSchema,
  FinancialTransactionSchema,
  FinancialAccountStateSchema,
  FinancialEventSchema,
  FinancialEventTypeSchema,
  FleetSchema,
  FraudReportRequestSchema,
  FraudReportResponseSchema,
  FuelDataSchema,
  FuelTypeSchema,
  FuelUnitOfMeasureSchema,
  FundingAccountSchema,
  FundingEventDetailsResponseSchema,
  FundingEventResponseSchema,
  FundingEventResponsesSchema,
  FundingEventSettlementSchema,
  HoldEventSchema,
  HoldEventTypeSchema,
  HoldStatusSchema,
  HoldTransactionSchema,
  HoldsResponseSchema,
  IndividualPatchSchema,
  InstallmentSchema,
  InstallmentPaymentSchema,
  InstallmentPlanResponseSchema,
  InstallmentPlanSourceSchema,
  InstallmentPlanStateSchema,
  InstallmentPlanStatementInstallmentSchema,
  InstallmentPlanStatementResponseSchema,
  InstallmentPlanStatementsResponseSchema,
  InstallmentPlansResponseSchema,
  InstanceFinancialAccountTypeSchema,
  InterestCalculationMethodSchema,
  InterestDetailsSchema,
  InterestRateSchema,
  KybBusinessEntitySchema,
  KybBusinessEntityPatchSchema,
  KybIndividualPatchSchema,
  KybKycPatchResponseSchema,
  KybPatchRequestSchema,
  KycIndividualPatchSchema,
  KycPatchRequestSchema,
  LimitWithProgressSchema,
  LineItemSchema,
  ListTransactionsResponseSchema,
  LoanTapeConfigurationSchema,
  LoanTapeRebuildConfigurationSchema,
  LoanTapeResponseSchema,
  LoanTapesResponseSchema,
  ManagementOperationActionRequestSchema,
  ManagementOperationCategorySchema,
  ManagementOperationDirectionSchema,
  ManagementOperationEventSchema,
  ManagementOperationEventTypeSchema,
  ManagementOperationTransactionSchema,
  ManagementOperationTransactionsResponseSchema,
  MastercardNetworkSpecificDataSchema,
  MerchantSchema,
  MerchantCurrencySchema,
  MethodSchema,
  MicroDepositVerificationRequestSchema,
  MonitoringCaseSchema,
  NetworkInfoSchema,
  NetworkRiskScoreSchema,
  NetworkSpecificDataSchema,
  NetworkTotalSchema,
  NetworkTotalsListSchema,
  NonPciCardResponseSchema,
  OnClosedAccountSchema,
  OpenToBuySchema,
  OpenToBuySummarySchema,
  OwnerTypeSchema,
  PatchRequestSchema,
  PatchResponseSchema,
  PaymentCredentialsSchema,
  PaymentCredentialsDeviceSchema,
  PaymentCredentialsMandateSchema,
  PaymentCredentialsMandateResponseSchema,
  PaymentCredentialsTypeSchema,
  PaymentTransactionSchema,
  PaymentAllocationSchema,
  PaymentCaseTransactionSchema,
  PaymentDetailsSchema,
  PaymentEventSchema,
  PaymentEventTypeSchema,
  PaymentReturnRequestSchema,
  PayoffDetailsSchema,
  PciCardResponseSchema,
  PeriodStateSchema,
  PosSchema,
  PosEntryModeSchema,
  PosTerminalSchema,
  PrimeRatesResponseSchema,
  PrioritySchema,
  QueueSchema,
  ReassignAccountRequestSchema,
  RegisterAccountNumberRequestSchema,
  RelatedAccountTokensSchema,
  RequiredDocumentSchema,
  ResultSchema,
  RetryBookTransferRequestSchema,
  RetryMicroDepositVerificationRequestSchema,
  RetryPrenoteVerificationRequestSchema,
  RuleResultSchema,
  SearchableAccountTypesSchema,
  SelectTfaMethodRequestSchema,
  SelectTfaMethodResponseSchema,
  ServiceTypeSchema,
  ServiceLocationSchema,
  SetVerificationMethodAllowedVerificationMethodsSchema,
  SetVerificationMethodRequestSchema,
  SettlementReportSchema,
  SettlementSummaryDetailsSchema,
  SignalsResponseSchema,
  SimulateAuthenticationRequestSchema,
  SimulateEnrollmentDocumentReviewRequestSchema,
  SimulateEnrollmentReviewRequestSchema,
  SimulateActionRequestSchema,
  SimulateOriginationReleaseRequestSchema,
  SimulateOriginationReturnRequestSchema,
  SimulatePaymentResponseSchema,
  SimulateReceiptRequestSchema,
  SpendLimitDurationSchema,
  StatementLineItemResponseSchema,
  StatementLineItemsResponseSchema,
  StatementResponseSchema,
  StatementTotalsSchema,
  StatementTypeSchema,
  StatementsResponseSchema,
  StatusSchema,
  StatusReasonsSchema,
  SubmitTfaRequestSchema,
  SubmitTfaResponseSchema,
  SupportedSimulationDeclineReasonsSchema,
  SupportedSimulationTypesSchema,
  TagsSchema,
  TagsPatchSchema,
  TaxDataSchema,
  TaxExemptIndicatorSchema,
  TfaMethodSchema,
  TierScheduleEntrySchema,
  TierScheduleResponseSchema,
  TokenInfoSchema,
  TokenizationSchema,
  TokenizationDeclineReasonSchema,
  TokenizationEventSchema,
  TokenizationEventOutcomeSchema,
  TokenizationRuleResultSchema,
  TokenizationTfaReasonSchema,
  TransactionAmountsSchema,
  TransactionCategorySchema,
  TransactionCategoryBalancesSchema,
  TransactionEventSchema,
  TransactionEventAmountsSchema,
  TransactionMerchantSchema,
  TransactionResultSchema,
  TransactionSeriesSchema,
  TransactionStatusSchema,
  TransferLimitItemSchema,
  TransferLimitsResponseSchema,
  TransferTypeSchema,
  UnverifiedCreateBankAccountApiRequestSchema,
  UnverifiedVerificationMethodSchema,
  UpdateBulkOrderRequestSchema,
  UpdateCaseRequestSchema,
  UpdateFinancialAccountStatusRequestSchema,
  UpdateFinancialAccountSubstatusSchema,
  UpdateQueueRequestSchema,
  UpdateBankAccountApiRequestSchema,
  UpdateTierScheduleEntryRequestSchema,
  UploadConstraintsSchema,
  VerificationApplicationSchema,
  VerificationMethodSchema,
  VerificationStateSchema,
  VisaNetworkSpecificDataSchema,
  VoidHoldRequestSchema,
  WirePartyDetailsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccountConfiguration: AccountConfigurationSchema,
    AccountHolder: AccountHolderSchema,
    AccountHolderBusinessResponse: AccountHolderBusinessResponseSchema,
    AccountHolderIndividualResponse: AccountHolderIndividualResponseSchema,
    AccountHolderVerificationApplication: AccountHolderVerificationApplicationSchema,
    AccountSpendLimits: AccountSpendLimitsSchema,
    AchMethodAttributes: AchMethodAttributesSchema,
    Address: AddressSchema,
    Address2: Address2Schema,
    AppleWebPushProvisioningResponse: AppleWebPushProvisioningResponseSchema,
    BusinessEntity: BusinessEntitySchema,
    CardProgram: CardProgramSchema,
    CardSpendLimits: CardSpendLimitsSchema,
    CardTransaction2: CardTransaction2Schema,
    Carrier: CarrierSchema,
    CreateFinancialAccountRequest: CreateFinancialAccountRequestSchema,
    CreatePaymentRequest: CreatePaymentRequestSchema,
    CreateStablecoinPaymentRequest: CreateStablecoinPaymentRequestSchema,
    DigitalCardArt: DigitalCardArtSchema,
    EnhancedDataListResponse: EnhancedDataListResponseSchema,
    Error2: Error2Schema,
    Event: EventSchema,
    EventSubscription: EventSubscriptionSchema,
    GoogleWebPushProvisioningResponse: GoogleWebPushProvisioningResponseSchema,
    Individual: IndividualSchema,
    Individual2: Individual2Schema,
    Kyb: KybSchema,
    KybDelegated: KybDelegatedSchema,
    KybDelegatedBusinessEntity: KybDelegatedBusinessEntitySchema,
    KybDelegatedIndividual: KybDelegatedIndividualSchema,
    KybIndividual: KybIndividualSchema,
    Kyc: KycSchema,
    KycExempt: KycExemptSchema,
    KycIndividual: KycIndividualSchema,
    MessageAttempt: MessageAttemptSchema,
    NetworkProgram: NetworkProgramSchema,
    PaymentMethodRequestAttributes: PaymentMethodRequestAttributesSchema,
    PostPaymentResponse: PostPaymentResponseSchema,
    RetryPaymentRequest: RetryPaymentRequestSchema,
    SettlementDetail: SettlementDetailSchema,
    ShippingAddress: ShippingAddressSchema,
    StablecoinMethodAttributes: StablecoinMethodAttributesSchema,
    Transfer: TransferSchema,
    UpdateFinancialAccountRequest: UpdateFinancialAccountRequestSchema,
    WebPushProvisioningResponse: WebPushProvisioningResponseSchema,
    WebPushProvisioningResponseHeader: WebPushProvisioningResponseHeaderSchema,
    WebPushProvisioningResponseJws: WebPushProvisioningResponseJwsSchema,
    WireMethodAttributes: WireMethodAttributesSchema,
    AccountFinancialAccountType: AccountFinancialAccountTypeSchema,
    AccountHolderResponse: AccountHolderResponseSchema,
    AccountStanding: AccountStandingSchema,
    AccountState: AccountStateSchema,
    AccountType: AccountTypeSchema,
    AccountTypeExternal: AccountTypeExternalSchema,
    AddCommentRequest: AddCommentRequestSchema,
    AddressPatch: AddressPatchSchema,
    AddressMatchResult: AddressMatchResultSchema,
    AmountTotals: AmountTotalsSchema,
    AmountDue: AmountDueSchema,
    Authentication: AuthenticationSchema,
    AutoCollectionConfigurationRequest: AutoCollectionConfigurationRequestSchema,
    AutoCollectionConfigurationResponse: AutoCollectionConfigurationResponseSchema,
    Avs: AvsSchema,
    Balance: BalanceSchema,
    BalanceDetails: BalanceDetailsSchema,
    Balances: BalancesSchema,
    BankAccountApiResponse: BankAccountApiResponseSchema,
    BankAccountsApiResponse: BankAccountsApiResponseSchema,
    BankVerifiedCreateBankAccountApiRequest: BankVerifiedCreateBankAccountApiRequestSchema,
    BankVerifiedVerificationMethod: BankVerifiedVerificationMethodSchema,
    BaseTransactionResponse: BaseTransactionResponseSchema,
    BaseTransactionsResponse: BaseTransactionsResponseSchema,
    BaseTransaction: BaseTransactionSchema,
    BaseTransactionFields: BaseTransactionFieldsSchema,
    BlockchainRecipient: BlockchainRecipientSchema,
    BlockchainRecipientRequest: BlockchainRecipientRequestSchema,
    BookTransferTransaction: BookTransferTransactionSchema,
    BookTransferCategory: BookTransferCategorySchema,
    BookTransferDetailedResults: BookTransferDetailedResultsSchema,
    BookTransferEvent: BookTransferEventSchema,
    BookTransferType: BookTransferTypeSchema,
    BulkOrderResponse: BulkOrderResponseSchema,
    CardCaseTransaction: CardCaseTransactionSchema,
    CardTransaction: CardTransactionSchema,
    CardholderAuthentication: CardholderAuthenticationSchema,
    CaseActivity: CaseActivitySchema,
    CaseActivityType: CaseActivityTypeSchema,
    CaseCard: CaseCardSchema,
    CaseEntity: CaseEntitySchema,
    CaseStatus: CaseStatusSchema,
    CaseTransaction: CaseTransactionSchema,
    CategoryBalances: CategoryBalancesSchema,
    CategoryDetails: CategoryDetailsSchema,
    CategoryTier: CategoryTierSchema,
    ChallengeResponse: ChallengeResponseSchema,
    ChallengeResponseUnprocessable: ChallengeResponseUnprocessableSchema,
    CommonData: CommonDataSchema,
    CreateBulkOrderRequest: CreateBulkOrderRequestSchema,
    CreateEmbedSessionRequest: CreateEmbedSessionRequestSchema,
    CreateEntityRequest: CreateEntityRequestSchema,
    CreateEntityResponse: CreateEntityResponseSchema,
    CreateFileRequest: CreateFileRequestSchema,
    CreatePaymentCredentialsRequest: CreatePaymentCredentialsRequestSchema,
    CreatePaymentCredentialsResponse: CreatePaymentCredentialsResponseSchema,
    CreateQueueRequest: CreateQueueRequestSchema,
    CreateTokenizationRequest: CreateTokenizationRequestSchema,
    CreateBookTransferRequest: CreateBookTransferRequestSchema,
    CreateCryptoAddressErrorResponse: CreateCryptoAddressErrorResponseSchema,
    CreateCryptoAddressErrorResponseContext: CreateCryptoAddressErrorResponseContextSchema,
    CreateExternalBankAccountErrorResponse: CreateExternalBankAccountErrorResponseSchema,
    CreateExternalBankAccountErrorResponseContext:
      CreateExternalBankAccountErrorResponseContextSchema,
    CreateExternalPaymentRequest: CreateExternalPaymentRequestSchema,
    CreateHoldRequest: CreateHoldRequestSchema,
    CreateManagementOperationEventType: CreateManagementOperationEventTypeSchema,
    CreateManagementOperationPublicRequest: CreateManagementOperationPublicRequestSchema,
    CreditDetails: CreditDetailsSchema,
    Currency: CurrencySchema,
    DebitDetails: DebitDetailsSchema,
    DeclineResult: DeclineResultSchema,
    DetailedResult: DetailedResultSchema,
    DetailedResults: DetailedResultsSchema,
    DirectionalLimits: DirectionalLimitsSchema,
    DisputeEvidence: DisputeEvidenceSchema,
    DisputeV1: DisputeV1Schema,
    Document: DocumentSchema,
    DocumentType: DocumentTypeSchema,
    DocumentUploadStatus: DocumentUploadStatusSchema,
    DocumentUploadStatusReasons: DocumentUploadStatusReasonsSchema,
    EditCommentRequest: EditCommentRequestSchema,
    EmbedSessionResponse: EmbedSessionResponseSchema,
    EnhancedData: EnhancedDataSchema,
    EntityResponse: EntityResponseSchema,
    EntityStatus: EntityStatusSchema,
    EntityType: EntityTypeSchema,
    EntityType2: EntityType2Schema,
    Error: ErrorSchema,
    EventType: EventTypeSchema,
    ExtendedCredit: ExtendedCreditSchema,
    ExternalBankAccountAddress: ExternalBankAccountAddressSchema,
    ExternalPaymentActionRequest: ExternalPaymentActionRequestSchema,
    ExternalPaymentActionWithProgressToRequest: ExternalPaymentActionWithProgressToRequestSchema,
    ExternalPaymentCategory: ExternalPaymentCategorySchema,
    ExternalPaymentDirection: ExternalPaymentDirectionSchema,
    ExternalPaymentEvent: ExternalPaymentEventSchema,
    ExternalPaymentEventType: ExternalPaymentEventTypeSchema,
    ExternalPaymentProgressTo: ExternalPaymentProgressToSchema,
    ExternalPaymentResponse: ExternalPaymentResponseSchema,
    ExternalPaymentsResponse: ExternalPaymentsResponseSchema,
    ExternalResource: ExternalResourceSchema,
    ExternalResourceType: ExternalResourceTypeSchema,
    ExternallyVerifiedCreateBankAccountApiRequest:
      ExternallyVerifiedCreateBankAccountApiRequestSchema,
    ExternallyVerifiedVerificationMethod: ExternallyVerifiedVerificationMethodSchema,
    File: FileSchema,
    FileStatus: FileStatusSchema,
    FinancialAccountBalance: FinancialAccountBalanceSchema,
    FinancialAccountCreditConfig: FinancialAccountCreditConfigSchema,
    FinancialAccountCreditConfigRequest: FinancialAccountCreditConfigRequestSchema,
    FinancialAccountCreditConfigResponse: FinancialAccountCreditConfigResponseSchema,
    FinancialAccountResponse: FinancialAccountResponseSchema,
    FinancialAccountStatus: FinancialAccountStatusSchema,
    FinancialAccountSubstatus: FinancialAccountSubstatusSchema,
    FinancialAccountTransaction: FinancialAccountTransactionSchema,
    FinancialAccountsResponse: FinancialAccountsResponseSchema,
    FinancialTransaction: FinancialTransactionSchema,
    FinancialAccountState: FinancialAccountStateSchema,
    FinancialEvent: FinancialEventSchema,
    FinancialEventType: FinancialEventTypeSchema,
    Fleet: FleetSchema,
    FraudReportRequest: FraudReportRequestSchema,
    FraudReportResponse: FraudReportResponseSchema,
    FuelData: FuelDataSchema,
    FuelType: FuelTypeSchema,
    FuelUnitOfMeasure: FuelUnitOfMeasureSchema,
    FundingAccount: FundingAccountSchema,
    FundingEventDetailsResponse: FundingEventDetailsResponseSchema,
    FundingEventResponse: FundingEventResponseSchema,
    FundingEventResponses: FundingEventResponsesSchema,
    FundingEventSettlement: FundingEventSettlementSchema,
    HoldEvent: HoldEventSchema,
    HoldEventType: HoldEventTypeSchema,
    HoldStatus: HoldStatusSchema,
    HoldTransaction: HoldTransactionSchema,
    HoldsResponse: HoldsResponseSchema,
    IndividualPatch: IndividualPatchSchema,
    Installment: InstallmentSchema,
    InstallmentPayment: InstallmentPaymentSchema,
    InstallmentPlanResponse: InstallmentPlanResponseSchema,
    InstallmentPlanSource: InstallmentPlanSourceSchema,
    InstallmentPlanState: InstallmentPlanStateSchema,
    InstallmentPlanStatementInstallment: InstallmentPlanStatementInstallmentSchema,
    InstallmentPlanStatementResponse: InstallmentPlanStatementResponseSchema,
    InstallmentPlanStatementsResponse: InstallmentPlanStatementsResponseSchema,
    InstallmentPlansResponse: InstallmentPlansResponseSchema,
    InstanceFinancialAccountType: InstanceFinancialAccountTypeSchema,
    InterestCalculationMethod: InterestCalculationMethodSchema,
    InterestDetails: InterestDetailsSchema,
    InterestRate: InterestRateSchema,
    KybBusinessEntity: KybBusinessEntitySchema,
    KybBusinessEntityPatch: KybBusinessEntityPatchSchema,
    KybIndividualPatch: KybIndividualPatchSchema,
    KybKycPatchResponse: KybKycPatchResponseSchema,
    KybPatchRequest: KybPatchRequestSchema,
    KycIndividualPatch: KycIndividualPatchSchema,
    KycPatchRequest: KycPatchRequestSchema,
    LimitWithProgress: LimitWithProgressSchema,
    LineItem: LineItemSchema,
    ListTransactionsResponse: ListTransactionsResponseSchema,
    LoanTapeConfiguration: LoanTapeConfigurationSchema,
    LoanTapeRebuildConfiguration: LoanTapeRebuildConfigurationSchema,
    LoanTapeResponse: LoanTapeResponseSchema,
    LoanTapesResponse: LoanTapesResponseSchema,
    ManagementOperationActionRequest: ManagementOperationActionRequestSchema,
    ManagementOperationCategory: ManagementOperationCategorySchema,
    ManagementOperationDirection: ManagementOperationDirectionSchema,
    ManagementOperationEvent: ManagementOperationEventSchema,
    ManagementOperationEventType: ManagementOperationEventTypeSchema,
    ManagementOperationTransaction: ManagementOperationTransactionSchema,
    ManagementOperationTransactionsResponse: ManagementOperationTransactionsResponseSchema,
    MastercardNetworkSpecificData: MastercardNetworkSpecificDataSchema,
    Merchant: MerchantSchema,
    MerchantCurrency: MerchantCurrencySchema,
    Method: MethodSchema,
    MicroDepositVerificationRequest: MicroDepositVerificationRequestSchema,
    MonitoringCase: MonitoringCaseSchema,
    NetworkInfo: NetworkInfoSchema,
    NetworkRiskScore: NetworkRiskScoreSchema,
    NetworkSpecificData: NetworkSpecificDataSchema,
    NetworkTotal: NetworkTotalSchema,
    NetworkTotalsList: NetworkTotalsListSchema,
    NonPciCardResponse: NonPciCardResponseSchema,
    OnClosedAccount: OnClosedAccountSchema,
    OpenToBuy: OpenToBuySchema,
    OpenToBuySummary: OpenToBuySummarySchema,
    OwnerType: OwnerTypeSchema,
    PatchRequest: PatchRequestSchema,
    PatchResponse: PatchResponseSchema,
    PaymentCredentials: PaymentCredentialsSchema,
    PaymentCredentialsDevice: PaymentCredentialsDeviceSchema,
    PaymentCredentialsMandate: PaymentCredentialsMandateSchema,
    PaymentCredentialsMandateResponse: PaymentCredentialsMandateResponseSchema,
    PaymentCredentialsType: PaymentCredentialsTypeSchema,
    PaymentTransaction: PaymentTransactionSchema,
    PaymentAllocation: PaymentAllocationSchema,
    PaymentCaseTransaction: PaymentCaseTransactionSchema,
    PaymentDetails: PaymentDetailsSchema,
    PaymentEvent: PaymentEventSchema,
    PaymentEventType: PaymentEventTypeSchema,
    PaymentReturnRequest: PaymentReturnRequestSchema,
    PayoffDetails: PayoffDetailsSchema,
    PciCardResponse: PciCardResponseSchema,
    PeriodState: PeriodStateSchema,
    Pos: PosSchema,
    PosEntryMode: PosEntryModeSchema,
    PosTerminal: PosTerminalSchema,
    PrimeRatesResponse: PrimeRatesResponseSchema,
    Priority: PrioritySchema,
    Queue: QueueSchema,
    ReassignAccountRequest: ReassignAccountRequestSchema,
    RegisterAccountNumberRequest: RegisterAccountNumberRequestSchema,
    RelatedAccountTokens: RelatedAccountTokensSchema,
    RequiredDocument: RequiredDocumentSchema,
    Result: ResultSchema,
    RetryBookTransferRequest: RetryBookTransferRequestSchema,
    RetryMicroDepositVerificationRequest: RetryMicroDepositVerificationRequestSchema,
    RetryPrenoteVerificationRequest: RetryPrenoteVerificationRequestSchema,
    RuleResult: RuleResultSchema,
    SearchableAccountTypes: SearchableAccountTypesSchema,
    SelectTfaMethodRequest: SelectTfaMethodRequestSchema,
    SelectTfaMethodResponse: SelectTfaMethodResponseSchema,
    ServiceType: ServiceTypeSchema,
    ServiceLocation: ServiceLocationSchema,
    SetVerificationMethodAllowedVerificationMethods:
      SetVerificationMethodAllowedVerificationMethodsSchema,
    SetVerificationMethodRequest: SetVerificationMethodRequestSchema,
    SettlementReport: SettlementReportSchema,
    SettlementSummaryDetails: SettlementSummaryDetailsSchema,
    SignalsResponse: SignalsResponseSchema,
    SimulateAuthenticationRequest: SimulateAuthenticationRequestSchema,
    SimulateEnrollmentDocumentReviewRequest: SimulateEnrollmentDocumentReviewRequestSchema,
    SimulateEnrollmentReviewRequest: SimulateEnrollmentReviewRequestSchema,
    SimulateActionRequest: SimulateActionRequestSchema,
    SimulateOriginationReleaseRequest: SimulateOriginationReleaseRequestSchema,
    SimulateOriginationReturnRequest: SimulateOriginationReturnRequestSchema,
    SimulatePaymentResponse: SimulatePaymentResponseSchema,
    SimulateReceiptRequest: SimulateReceiptRequestSchema,
    SpendLimitDuration: SpendLimitDurationSchema,
    StatementLineItemResponse: StatementLineItemResponseSchema,
    StatementLineItemsResponse: StatementLineItemsResponseSchema,
    StatementResponse: StatementResponseSchema,
    StatementTotals: StatementTotalsSchema,
    StatementType: StatementTypeSchema,
    StatementsResponse: StatementsResponseSchema,
    Status: StatusSchema,
    StatusReasons: StatusReasonsSchema,
    SubmitTfaRequest: SubmitTfaRequestSchema,
    SubmitTfaResponse: SubmitTfaResponseSchema,
    SupportedSimulationDeclineReasons: SupportedSimulationDeclineReasonsSchema,
    SupportedSimulationTypes: SupportedSimulationTypesSchema,
    Tags: TagsSchema,
    TagsPatch: TagsPatchSchema,
    TaxData: TaxDataSchema,
    TaxExemptIndicator: TaxExemptIndicatorSchema,
    TfaMethod: TfaMethodSchema,
    TierScheduleEntry: TierScheduleEntrySchema,
    TierScheduleResponse: TierScheduleResponseSchema,
    TokenInfo: TokenInfoSchema,
    Tokenization: TokenizationSchema,
    TokenizationDeclineReason: TokenizationDeclineReasonSchema,
    TokenizationEvent: TokenizationEventSchema,
    TokenizationEventOutcome: TokenizationEventOutcomeSchema,
    TokenizationRuleResult: TokenizationRuleResultSchema,
    TokenizationTfaReason: TokenizationTfaReasonSchema,
    TransactionAmounts: TransactionAmountsSchema,
    TransactionCategory: TransactionCategorySchema,
    TransactionCategoryBalances: TransactionCategoryBalancesSchema,
    TransactionEvent: TransactionEventSchema,
    TransactionEventAmounts: TransactionEventAmountsSchema,
    TransactionMerchant: TransactionMerchantSchema,
    TransactionResult: TransactionResultSchema,
    TransactionSeries: TransactionSeriesSchema,
    TransactionStatus: TransactionStatusSchema,
    TransferLimitItem: TransferLimitItemSchema,
    TransferLimitsResponse: TransferLimitsResponseSchema,
    TransferType: TransferTypeSchema,
    UnverifiedCreateBankAccountApiRequest: UnverifiedCreateBankAccountApiRequestSchema,
    UnverifiedVerificationMethod: UnverifiedVerificationMethodSchema,
    UpdateBulkOrderRequest: UpdateBulkOrderRequestSchema,
    UpdateCaseRequest: UpdateCaseRequestSchema,
    UpdateFinancialAccountStatusRequest: UpdateFinancialAccountStatusRequestSchema,
    UpdateFinancialAccountSubstatus: UpdateFinancialAccountSubstatusSchema,
    UpdateQueueRequest: UpdateQueueRequestSchema,
    UpdateBankAccountApiRequest: UpdateBankAccountApiRequestSchema,
    UpdateTierScheduleEntryRequest: UpdateTierScheduleEntryRequestSchema,
    UploadConstraints: UploadConstraintsSchema,
    VerificationApplication: VerificationApplicationSchema,
    VerificationMethod: VerificationMethodSchema,
    VerificationState: VerificationStateSchema,
    VisaNetworkSpecificData: VisaNetworkSpecificDataSchema,
    VoidHoldRequest: VoidHoldRequestSchema,
    WirePartyDetails: WirePartyDetailsSchema,
  })
  .get('/v1/account_holders', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAccountHoldersQuery,
    response: { 200: V1Model.getAccountHoldersResponse200, 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['Account Holder'],
      summary: 'Get a list of individual or business account holders',
      description:
        'Get a list of individual or business account holders and their KYC or KYB evaluation status.',
      operationId: 'getAccountHolders',
    },
  })
  .post('/v1/account_holders', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postAccountHoldersBody,
    response: {
      200: V1Model.postAccountHoldersResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account Holder'],
      summary: 'Create an individual or business account holder',
      description:
        'Create an account holder and initiate the appropriate onboarding workflow.  Account holders and accounts have a 1:1 relationship. When an account holder is successfully created an associated account is also created.\nAll calls to this endpoint will return a synchronous response. The response time will depend on the workflow. In some cases, the response may indicate the workflow is under review or further action will be needed to complete the account creation process.\nThis endpoint can only be used on accounts that are part of the program that the calling API key manages.',
      operationId: 'postAccountHolders',
    },
  })
  .get('/v1/account_holders/:account_holder_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountHolderParams,
    response: {
      200: 'AccountHolder',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account Holder'],
      summary: 'Get an individual or business account holder',
      description:
        'Get an Individual or Business Account Holder and/or their KYC or KYB evaluation status.',
      operationId: 'getAccountHolder',
    },
  })
  .patch('/v1/account_holders/:account_holder_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchAccountHolderParams,
    body: V1Model.patchAccountHolderBody,
    response: { 200: V1Model.patchAccountHolderResponse200, 404: 'Error' },
    detail: {
      tags: ['Account Holder'],
      summary: 'Update account holder information and possibly resubmit for evaluation',
      description:
        "Update the information associated with a particular account holder (including business owners and control persons associated to a business account).\nIf Lithic is performing KYB or KYC and additional verification is required we will run the individual's or business's updated information again and return whether the status is accepted or pending (i.e., further action required).\nAll calls to this endpoint will return a synchronous response. The response time will depend on the workflow. In some cases, the response may indicate the workflow is under review or further action will be needed to complete the account creation process.\nThis endpoint can only be used on existing accounts that are part of the program that the calling API key manages.",
      operationId: 'patchAccountHolder',
    },
  })
  .get('/v1/account_holders/:account_holder_token/documents', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountHolderDocumentsParams,
    response: {
      200: V1Model.getAccountHolderDocumentsResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account Holder'],
      summary: 'Get account holder document uploads',
      description:
        'Retrieve the status of account holder document uploads, or retrieve the upload URLs to process your image uploads.\n\nNote that this is not equivalent to checking the status of the KYC evaluation overall (a document may be successfully uploaded but not be sufficient for KYC to pass).\n\nIn the event your upload URLs have expired, calling this endpoint will refresh them.\nSimilarly, in the event a previous account holder document upload has failed, you can use this endpoint to get a new upload URL for the failed image upload.\n\nWhen a new document upload is generated for a failed attempt, the response will show an additional entry in the `required_document_uploads` list\nin a `PENDING` state for the corresponding `image_type`.\n',
      operationId: 'getAccountHolderDocuments',
    },
  })
  .post('/v1/account_holders/:account_holder_token/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postAccountHolderDocumentsParams,
    body: V1Model.postAccountHolderDocumentsBody,
    response: { 201: 'Document', 400: 'Error', 401: 'Error', 409: 'Error', 429: 'Error' },
    detail: {
      tags: ['Account Holder'],
      summary: 'Initiate account holder document upload',
      description:
        'Use this endpoint to identify which type of supported government-issued documentation you will upload for further verification.\nIt will return two URLs to upload your document images to - one for the front image and one for the back image.\n\nThis endpoint is only valid for evaluations in a `PENDING_DOCUMENT` state.\n\nSupported file types include `jpg`, `png`, and `pdf`. Each file must be less than 15 MiB. Once both required uploads have been successfully completed, your document will be run through KYC verification.\n\nIf you have registered a webhook, you will receive evaluation updates for any document submission evaluations, as well as for any failed document uploads.\n\nTwo document submission attempts are permitted via this endpoint before a `REJECTED` status is returned and the account creation process is ended. Currently only one type of\naccount holder document is supported per KYC verification.\n',
      operationId: 'postAccountHolderDocuments',
    },
  })
  .get('/v1/account_holders/:account_holder_token/documents/:document_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountHolderDocumentByTokenParams,
    response: { 200: 'Document', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Account Holder'],
      summary: 'Get account holder document upload status',
      description:
        'Check the status of an account holder document upload, or retrieve the upload URLs to process your image uploads.\n\nNote that this is not equivalent to checking the status of the KYC evaluation overall (a document may be successfully uploaded but not be sufficient for KYC to pass).\n\nIn the event your upload URLs have expired, calling this endpoint will refresh them.\nSimilarly, in the event a document upload has failed, you can use this endpoint to get a new upload URL for the failed image upload.\n\nWhen a new account holder document upload is generated for a failed attempt, the response will show an additional entry in the `required_document_uploads` array\nin a `PENDING` state for the corresponding `image_type`.\n',
      operationId: 'getAccountHolderDocumentByToken',
    },
  })
  .post('/v1/account_holders/:account_holder_token/entities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postAccountHolderEntitiesParams,
    body: 'CreateEntityRequest',
    response: {
      200: 'CreateEntityResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account Holder'],
      summary:
        'Create a new beneficial owner individual or replace the existing control person entity',
      description:
        'Create a new beneficial owner individual or replace the control person entity on an existing KYB account holder. This endpoint is only applicable for account holders enrolled through a KYB workflow with the Persona KYB provider.\nA new control person can only replace the existing one. A maximum of 4 beneficial owners can be associated with an account holder.',
      operationId: 'postAccountHolderEntities',
    },
  })
  .delete('/v1/account_holders/:account_holder_token/entities/:entity_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAccountHolderEntityParams,
    response: { 200: 'EntityResponse', 401: 'Error', 404: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Account Holder'],
      summary: 'Deactivate a beneficial owner individual',
      description:
        'Deactivate a beneficial owner individual on an existing KYB account holder. Only beneficial owner individuals can be deactivated.',
      operationId: 'deleteAccountHolderEntity',
    },
  })
  .get('/v1/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAccountsQuery,
    response: {
      200: V1Model.getAccountsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account'],
      summary: 'List accounts',
      description: 'List account configurations.\n',
      operationId: 'getAccounts',
    },
  })
  .get('/v1/accounts/:account_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountByTokenParams,
    response: {
      200: 'AccountConfiguration',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account'],
      summary: 'Get account',
      description: 'Get account configuration such as spend limits.',
      operationId: 'getAccountByToken',
    },
  })
  .patch('/v1/accounts/:account_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchAccountByTokenParams,
    body: V1Model.patchAccountByTokenBody,
    response: {
      200: 'AccountConfiguration',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account'],
      summary: 'Update account',
      description:
        'Update account configuration such as state or spend limits. Can only be run on accounts that are part of the program managed by this API key.\nAccounts that are in the `PAUSED` state will not be able to transact or create new cards.\n',
      operationId: 'patchAccountByToken',
    },
  })
  .get('/v1/accounts/:account_token/spend_limits', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountSpendLimitsParams,
    response: { 200: 'AccountSpendLimits', 401: 'Error', 404: 'Error', 409: 'Error', 429: 'Error' },
    detail: {
      tags: ['Account'],
      summary: "Get account's available spend limits",
      description:
        "Get an Account's available spend limits, which is based on the spend limit configured on the Account and the amount already spent over the spend limit's duration. For example, if the Account has a daily spend limit of $1000 configured, and has spent $600 in the last 24 hours, the available spend limit returned would be $400.",
      operationId: 'getAccountSpendLimits',
    },
  })
  .get('/v1/cards/:card_token/signals', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCardSignalsParams,
    response: {
      200: 'SignalsResponse',
      400: V1Model.getCardSignalsResponse400,
      403: V1Model.getCardSignalsResponse403,
      404: V1Model.getCardSignalsResponse404,
    },
    detail: {
      tags: ['Card'],
      summary: 'Fetch card signals',
      description:
        "Returns behavioral feature state derived from a card's transaction history.\n\nThese signals expose the same data used by behavioral rule attributes (e.g. `AMOUNT_Z_SCORE` with `scope: CARD`, `IS_NEW_COUNTRY` with `scope: CARD`) and custom code `TRANSACTION_HISTORY_SIGNALS` features, allowing clients to inspect feature values before writing rules and debug rule behavior.\n",
      operationId: 'getCardSignals',
    },
  })
  .get('/v1/accounts/:account_token/signals', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountSignalsParams,
    response: {
      200: 'SignalsResponse',
      400: V1Model.getAccountSignalsResponse400,
      403: V1Model.getAccountSignalsResponse403,
      404: V1Model.getAccountSignalsResponse404,
    },
    detail: {
      tags: ['Account'],
      summary: 'Fetch account signals',
      description:
        "Returns behavioral feature state derived from an account's transaction history.\n\nThese signals expose the same data used by behavioral rule attributes (e.g. `AMOUNT_Z_SCORE`\nwith `scope: ACCOUNT`, `IS_NEW_COUNTRY` with `scope: ACCOUNT`) and custom code\n`TRANSACTION_HISTORY_SIGNALS` features, allowing clients to inspect feature values before\nwriting rules and debug rule behavior.\n\nNote: 3DS fields are not available at the account scope and will be null.\n",
      operationId: 'getAccountSignals',
    },
  })
  .get('/v1/auth_stream/secret', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getAuthStreamSecretResponse200, 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['Auth Stream Access (ASA)'],
      summary: 'Retrieve the ASA HMAC secret key',
      description:
        'Retrieve the ASA HMAC secret key. If one does not exist for your program yet, calling this endpoint will create one for you. The headers (which you can use to verify webhooks) will begin appearing shortly after calling this endpoint for the first time. See [this page](https://docs.lithic.com/docs/auth-stream-access-asa#asa-webhook-verification) for more detail about verifying ASA webhooks.\n',
      operationId: 'getAuthStreamSecret',
    },
  })
  .post('/v1/auth_stream/secret/rotate', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['Auth Stream Access (ASA)'],
      summary: 'Rotate the ASA HMAC secret key',
      description:
        'Generate a new ASA HMAC secret key. The old ASA HMAC secret key will be deactivated 24 hours after a successful request to this endpoint. Make a [`GET /auth_stream/secret`](https://docs.lithic.com/reference/getauthstreamsecret) request to retrieve the new secret key.\n',
      operationId: 'rotateAuthStreamSecret',
    },
  })
  .get('/v1/balances', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getBalancesQuery,
    response: {
      200: V1Model.getBalancesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Balance'],
      summary: 'List balances',
      description: 'Get the balances for a program, business, or a given end-user account',
      operationId: 'getBalances',
    },
  })
  .get('/v1/card_programs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCardProgramsQuery,
    response: {
      200: V1Model.getCardProgramsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'List card programs',
      description: 'List card programs.',
      operationId: 'getCardPrograms',
    },
  })
  .get('/v1/card_programs/:card_program_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCardProgramParams,
    response: {
      200: 'CardProgram',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Get card program',
      description: 'Get card program.',
      operationId: 'getCardProgram',
    },
  })
  .get('/v1/cards', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCardsQuery,
    response: {
      200: V1Model.getCardsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'List cards',
      description: 'List cards.',
      operationId: 'getCards',
    },
  })
  .post('/v1/cards', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.postCardsHeaders,
    body: V1Model.postCardsBody,
    response: { 200: 'PciCardResponse', 400: 'Error', 401: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Card'],
      summary: 'Create card',
      description:
        'Create a new virtual or physical card. Parameters `shipping_address` and `product_id` only apply to physical cards.\n',
      operationId: 'postCards',
    },
  })
  .post('/v1/cards/search_by_pan', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.searchCardByPanBody,
    response: {
      200: 'PciCardResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Search for card by PAN',
      description:
        'Get card configuration such as spend limit and state. Customers must be PCI compliant to use this endpoint. Please contact [support.lithic.com](https://support.lithic.com/) for questions.\n*Note: this is a `POST` endpoint because it is more secure to send sensitive data in a request body than in a URL.*',
      operationId: 'searchCardByPan',
    },
  })
  .get('/v1/cards/:card_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCardByTokenParams,
    response: {
      200: 'PciCardResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Get card',
      description: 'Get card configuration such as spend limit and state.',
      operationId: 'getCardByToken',
    },
  })
  .patch('/v1/cards/:card_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchCardByTokenParams,
    body: V1Model.patchCardByTokenBody,
    response: {
      200: 'PciCardResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Update card',
      description:
        'Update the specified properties of the card. Unsupplied properties will remain unchanged.\n\n*Note: setting a card to a `CLOSED` state is a final action that cannot be undone.*\n',
      operationId: 'patchCardByToken',
    },
  })
  .get('/v1/cards/:card_token/balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCardBalanceParams,
    query: V1Model.getCardBalanceQuery,
    response: {
      200: V1Model.getCardBalanceResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Get card balances',
      description: 'Get the balances for a given card.',
      operationId: 'getCardBalance',
    },
  })
  .get('/v1/cards/:card_token/financial_transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCardFinancialTransactionsParams,
    query: V1Model.getCardFinancialTransactionsQuery,
    response: {
      200: V1Model.getCardFinancialTransactionsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'List card financial transactions',
      description: 'List the financial transactions for a given card.',
      operationId: 'getCardFinancialTransactions',
    },
  })
  .get(
    '/v1/cards/:card_token/financial_transactions/:financial_transaction_token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getCardFinancialTransactionByTokenParams,
      response: {
        200: 'FinancialAccountTransaction',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Card'],
        summary: 'Get card financial transaction',
        description: 'Get the card financial transaction for the provided token.',
        operationId: 'getCardFinancialTransactionByToken',
      },
    },
  )
  .post('/v1/cards/:card_token/provision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postCardProvisionParams,
    body: V1Model.postCardProvisionBody,
    response: {
      200: V1Model.postCardProvisionResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Provision card (Digital Wallet)',
      description:
        "Allow your cardholders to directly add payment cards to the device's digital wallet (e.g. Apple Pay) with one touch from your app.\n\nThis requires some additional setup and configuration. Please [Contact Us](https://lithic.com/contact) or your Customer Success representative for more information.\n",
      operationId: 'postCardProvision',
    },
  })
  .post('/v1/cards/:card_token/web_provision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postCardWebProvisionParams,
    body: V1Model.postCardWebProvisionBody,
    response: {
      200: 'WebPushProvisioningResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Web Push Provision card (Digital Wallet)',
      description:
        "Allow your cardholders to directly add payment cards to the device's digital wallet from a browser on the web.\n\nThis requires some additional setup and configuration. Please [Contact Us](https://lithic.com/contact) or your Customer Success representative for more information.\n",
      operationId: 'postCardWebProvision',
    },
  })
  .post('/v1/cards/:card_token/reissue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postCardReissueParams,
    body: V1Model.postCardReissueBody,
    response: {
      200: 'PciCardResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Reissue physical card',
      description:
        'Initiate print and shipment of a duplicate physical card (e.g. card is physically damaged).  The PAN, expiry, and CVC2 will remain the same and the original card can continue to be used until the new card is activated.\nOnly applies to cards of type `PHYSICAL`.  A card can be reissued or renewed a total of 8 times.\nReturns `409` if the card is still ongoing manufacturing when using Thales as a manufacturer.',
      operationId: 'postCardReissue',
    },
  })
  .post('/v1/cards/:card_token/renew', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postCardRenewParams,
    body: V1Model.postCardRenewBody,
    response: {
      200: 'PciCardResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Renew a card',
      description:
        'Applies to card types `PHYSICAL` and `VIRTUAL`.\nFor `PHYSICAL`, creates a new card with the same card token and PAN, but updated expiry and CVC2 code. The original card will keep working for card-present transactions until the new card is activated. For card-not-present transactions, the original card details (expiry, CVC2) will also keep working until the new card is activated.\nA `PHYSICAL` card can be reissued or renewed a total of 8 times.\nFor `VIRTUAL`, the card will retain the same card token and PAN and receive an updated expiry and CVC2 code.\n`product_id`, `shipping_method`, `shipping_address`, `carrier` are only relevant for renewing `PHYSICAL` cards.\nReturns `409` if the card is still ongoing manufacturing when using Thales as a manufacturer.',
      operationId: 'postCardRenew',
    },
  })
  .post('/v1/cards/:card_token/reassign_account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postCardReassignAccountParams,
    body: 'ReassignAccountRequest',
    response: {
      200: 'PciCardResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Reassign a card to another account',
      description:
        'Reassigns a card to another account. The card must be in an `OPEN` or `PAUSED` state, and the destination account must be in an `ACTIVE` state.\n\nClients must contact their Lithic account manager for access to this endpoint.\n',
      operationId: 'postCardReassignAccount',
    },
  })
  .post('/v1/cards/:card_token/convert_physical', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postConvertPhysicalParams,
    body: V1Model.postConvertPhysicalBody,
    response: {
      200: 'PciCardResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Convert virtual to physical card',
      description:
        "Convert a virtual card into a physical card and manufacture it.\nCustomer must supply relevant fields for physical card creation including `product_id`, `carrier`, `shipping_method`, and `shipping_address`.\nThe card token will be unchanged.  The card's type will be altered to `PHYSICAL`.\nThe card will be set to state `PENDING_FULFILLMENT` and fulfilled at next fulfillment cycle.\nVirtual cards created on card programs which do not support physical cards cannot be converted.  The card program cannot be changed as part of the conversion.  Cards must be in an `OPEN` state to be converted.\nOnly applies to cards of type `VIRTUAL` (or existing cards with deprecated types of `DIGITAL_WALLET` and `UNLOCKED`).",
      operationId: 'postConvertPhysical',
    },
  })
  .get('/v1/cards/:card_token/spend_limits', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCardSpendLimitsParams,
    response: { 200: 'CardSpendLimits', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Card'],
      summary: "Get card's available spend limit",
      description:
        "Get a Card's available spend limit, which is based on the spend limit configured on the Card and the amount already spent over the spend limit's duration. For example, if the Card has a monthly spend limit of $1000 configured, and has spent $600 in the last month, the available spend limit returned would be $400.",
      operationId: 'getCardSpendLimits',
    },
  })
  .post('/v1/cards/:card_token/embed', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createCardEmbedSessionParams,
    body: 'CreateEmbedSessionRequest',
    response: {
      200: 'EmbedSessionResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Create card embed session',
      description:
        "Creates a short-lived session for displaying card details or setting a card PIN in\nLithic-hosted iframes. Create the session on your backend to not expose your API key in browser code.\n\nA session token can only be used to reveal card details (per embed type) or submit a pin a single time. Attempting to\nre-use session tokens will result in 401's.\n",
      operationId: 'createCardEmbedSession',
    },
  })
  .post('/v1/card_authorizations/:event_token/challenge_response', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.respondToAuthorizationChallengeParams,
    body: V1Model.respondToAuthorizationChallengeBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Card Authorizations'],
      summary: 'Respond to Authorization Challenge',
      description:
        "Card program's response to Authorization Challenge.\nPrograms that have Authorization Challenges configured as Out of Band receive a [card_authorization.challenge](https://docs.lithic.com/reference/cardauthorizationchallengewebhook) webhook when an authorization attempt triggers a challenge.\nThe card program should respond using this endpoint after the cardholder completes the challenge.",
      operationId: 'respondToAuthorizationChallenge',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/card_bulk_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCardBulkOrdersQuery,
    response: {
      200: V1Model.getCardBulkOrdersResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card Bulk Orders'],
      summary: 'List bulk orders',
      description: 'List bulk orders for physical card shipments',
      operationId: 'getCardBulkOrders',
    },
  })
  .post('/v1/card_bulk_orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBulkOrderRequest',
    response: { 201: 'BulkOrderResponse', 400: 'Error', 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['Card Bulk Orders'],
      summary: 'Create bulk order',
      description:
        'Create a new bulk order for physical card shipments. Cards can be added to the order via the POST /v1/cards endpoint by specifying the bulk_order_token. Lock the order via PATCH /v1/card_bulk_orders/{bulk_order_token} to prepare for shipment. Please work with your Customer Success Manager and card personalization bureau to ensure bulk shipping is supported for your program.',
      operationId: 'postCardBulkOrder',
    },
  })
  .get('/v1/card_bulk_orders/:bulk_order_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCardBulkOrderParams,
    response: { 200: 'BulkOrderResponse', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Card Bulk Orders'],
      summary: 'Get bulk order',
      description: 'Retrieve a specific bulk order by token',
      operationId: 'getCardBulkOrder',
    },
  })
  .patch('/v1/card_bulk_orders/:bulk_order_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchCardBulkOrderParams,
    body: 'UpdateBulkOrderRequest',
    response: { 200: 'BulkOrderResponse', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Card Bulk Orders'],
      summary: 'Update bulk order',
      description:
        'Update a bulk order. Primarily used to lock the order, preventing additional cards from being added',
      operationId: 'patchCardBulkOrder',
    },
  })
  .get('/v1/digital_card_art', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getDigitalCardArtQuery,
    response: {
      200: V1Model.getDigitalCardArtResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'List digital card art',
      description: 'List digital card art.',
      operationId: 'getDigitalCardArt',
    },
  })
  .get('/v1/digital_card_art/:digital_card_art_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDigitalCardArtByTokenParams,
    response: {
      200: 'DigitalCardArt',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Get digital card art by token',
      description: 'Get digital card art by token.',
      operationId: 'getDigitalCardArtByToken',
    },
  })
  .get('/v1/disputes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getDisputesQuery,
    response: {
      200: V1Model.getDisputesResponse200,
      400: 'Error',
      401: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Chargeback'],
      summary: 'List chargeback requests',
      description: 'List chargeback requests.',
      operationId: 'getDisputes',
    },
  })
  .post('/v1/disputes', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postDisputesBody,
    response: { 201: 'DisputeV1', 400: 'Error', 401: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Chargeback'],
      summary: 'Request chargeback',
      description: 'Request a chargeback.',
      operationId: 'postDisputes',
    },
  })
  .get('/v1/disputes/:dispute_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDisputeByTokenParams,
    response: { 200: 'DisputeV1', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Chargeback'],
      summary: 'Get chargeback request',
      description: 'Get chargeback request.',
      operationId: 'getDisputeByToken',
    },
  })
  .delete('/v1/disputes/:dispute_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDisputeByTokenParams,
    response: { 200: 'DisputeV1', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Chargeback'],
      summary: 'Withdraw chargeback request',
      description: 'Withdraw chargeback request.',
      operationId: 'deleteDisputeByToken',
    },
  })
  .patch('/v1/disputes/:dispute_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDisputeByTokenParams,
    body: V1Model.updateDisputeByTokenBody,
    response: {
      200: 'DisputeV1',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Chargeback'],
      summary: 'Update chargeback request',
      description: 'Update chargeback request. Can only be modified if status is `NEW`.',
      operationId: 'updateDisputeByToken',
    },
  })
  .get('/v1/disputes/:dispute_token/evidences', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDisputeEvidencesParams,
    query: V1Model.getDisputeEvidencesQuery,
    response: {
      200: V1Model.getDisputeEvidencesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Chargeback'],
      summary: 'List evidence',
      description: 'List evidence for a chargeback request.',
      operationId: 'getDisputeEvidences',
    },
  })
  .post('/v1/disputes/:dispute_token/evidences', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postEvidenceDocumentParams,
    body: V1Model.postEvidenceDocumentBody,
    response: { 201: 'DisputeEvidence', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Chargeback'],
      summary: 'Upload evidence',
      description:
        'Use this endpoint to upload evidence for a chargeback request. It will return a URL to upload your documents to. The URL will expire in 30 minutes.\n\nUploaded documents must either be a `jpg`, `png` or `pdf` file, and each must be less than 5 GiB.\n',
      operationId: 'postEvidenceDocument',
    },
  })
  .get('/v1/disputes/:dispute_token/evidences/:evidence_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDisputeEvidenceByTokenParams,
    response: { 200: 'DisputeEvidence', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Chargeback'],
      summary: 'Get evidence',
      description: 'Get evidence for a chargeback request.',
      operationId: 'getDisputeEvidenceByToken',
    },
  })
  .delete('/v1/disputes/:dispute_token/evidences/:evidence_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDisputeEvidenceByTokenParams,
    response: { 200: 'DisputeEvidence', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Chargeback'],
      summary: 'Delete evidence',
      description:
        'Soft delete evidence for a chargeback request. Evidence will not be reviewed or submitted by Lithic after it is withdrawn.',
      operationId: 'deleteDisputeEvidenceByToken',
    },
  })
  .get('/v1/embed/card', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getEmbedCardQuery,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Card'],
      summary: 'Embedded card UI',
      description:
        '**Deprecated.** Use the modern embedded card flow instead: create a session with `POST /v1/cards/{card_token}/embed` and render it via `GET /v1/embed`.\n\nHandling full card PANs and CVV codes requires that you comply with the Payment Card Industry Data Security Standards (PCI DSS). Some clients choose to reduce their compliance obligations by leveraging our embedded card UI solution documented below.\n\nIn this setup, PANs and CVV codes are presented to the end-user via a card UI that we provide, optionally styled in the customer\'s branding using a specified css stylesheet. A user\'s browser makes the request directly to api.lithic.com, so card PANs and CVVs never touch the API customer\'s servers while full card data is displayed to their end-users. The response contains an HTML document (see Embedded Card UI or Changelog for upcoming changes in January). This means that the url for the request can be inserted straight into the `src` attribute of an iframe.\n\n```html\n<iframe id="card-iframe"\n        src="https://sandbox.lithic.com/v1/embed/card?embed_request=eyJjc3MiO...;hmac=r8tx1..."\n        allow="clipboard-write" class="content"></iframe>\n```\n\nYou should compute the request payload on the server side. You can render it (or the whole iframe) on the server or make an ajax call from your front end code, but **do not ever embed your API key into front end code, as doing so introduces a serious security vulnerability**.\n',
      operationId: 'getEmbedCard',
    },
  })
  .get('/v1/embed', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCardEmbedQuery,
    response: { 200: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Card'],
      summary: 'Get card embed iframe',
      description:
        'Returns a Lithic-hosted HTML document for a single card detail or PIN setting control. Use\nthe URL, including its query parameters, as the `src` of an iframe. The session must be created\non your server with `POST /v1/cards/{card_token}/embed`.\n',
      operationId: 'getCardEmbed',
    },
  })
  .get('/v1/fraud/transactions/:transaction_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFraudReportParams,
    response: {
      200: 'FraudReportResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Fraud Report'],
      summary: 'Get a fraud report for a transaction',
      description:
        'Retrieve a fraud report for a specific transaction identified by its unique transaction token.\n',
      operationId: 'getFraudReport',
    },
  })
  .post('/v1/fraud/transactions/:transaction_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createUpdateFraudReportParams,
    body: 'FraudReportRequest',
    response: {
      200: 'FraudReportResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Fraud Report'],
      summary: 'Create or update a fraud report for a transaction',
      description:
        'Report fraud for a specific transaction token by providing details such as fraud type, fraud status, and any additional comments.\n',
      operationId: 'createUpdateFraudReport',
    },
  })
  .get('/v1/transactions/:transaction_token/enhanced_commercial_data', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listEnhancedTransactionDataParams,
    response: {
      200: 'EnhancedDataListResponse',
      400: 'Error',
      401: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'List enhanced commercial data',
      description:
        'Get all L2/L3 enhanced commercial data associated with a transaction. Not available in sandbox.',
      operationId: 'listEnhancedTransactionData',
    },
  })
  .post('/v1/transactions/:transaction_token/expire_authorization', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.expireAuthorizationParams,
    response: { 202: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Transaction'],
      summary: 'Expire an authorization',
      description: 'Expire authorization',
      operationId: 'expireAuthorization',
    },
  })
  .post('/v1/transactions/:transaction_token/route', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.routeTransactionParams,
    body: V1Model.routeTransactionBody,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'Route a transaction',
      description:
        'Route a card transaction to a financial account. Only available for select use cases and programs.',
      operationId: 'routeTransaction',
    },
  })
  .get('/v1/transactions/events/:event_token/enhanced_commercial_data', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEnhancedTransactionDataParams,
    response: { 200: 'EnhancedData', 400: 'Error', 401: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Transaction'],
      summary: 'Get enhanced commercial data',
      description:
        'Get L2/L3 enhanced commercial data associated with a transaction event. Not available in sandbox.',
      operationId: 'getEnhancedTransactionData',
    },
  })
  .get('/v1/event_subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getEventSubscriptionsQuery,
    response: {
      200: V1Model.getEventSubscriptionsResponse200,
      400: 'Error',
      401: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Event'],
      summary: 'List event subscriptions',
      description: 'List all the event subscriptions.',
      operationId: 'getEventSubscriptions',
    },
  })
  .post('/v1/event_subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createEventSubscriptionBody,
    response: { 201: 'EventSubscription', 400: 'Error', 401: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Event'],
      summary: 'Create event subscription',
      description: 'Create a new event subscription.',
      operationId: 'createEventSubscription',
    },
  })
  .get('/v1/event_subscriptions/:event_subscription_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEventSubscriptionParams,
    response: {
      200: 'EventSubscription',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Event'],
      summary: 'Get event subscription',
      description: 'Get an event subscription.',
      operationId: 'getEventSubscription',
    },
  })
  .delete('/v1/event_subscriptions/:event_subscription_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteEventSubscriptionParams,
    body: V1Model.deleteEventSubscriptionBody,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Event'],
      summary: 'Delete event subscription',
      description: 'Delete an event subscription.',
      operationId: 'deleteEventSubscription',
    },
  })
  .patch('/v1/event_subscriptions/:event_subscription_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateEventSubscriptionParams,
    body: V1Model.updateEventSubscriptionBody,
    response: {
      200: 'EventSubscription',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Event'],
      summary: 'Update event subscription',
      description: 'Update an event subscription.',
      operationId: 'updateEventSubscription',
    },
  })
  .get('/v1/event_subscriptions/:event_subscription_token/attempts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMessageAttemptsForEventSubscriptionParams,
    query: V1Model.getMessageAttemptsForEventSubscriptionQuery,
    response: {
      200: V1Model.getMessageAttemptsForEventSubscriptionResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Event'],
      summary: 'List message attempts for an event subscription',
      description: 'List all the message attempts for a given event subscription.',
      operationId: 'getMessageAttemptsForEventSubscription',
    },
  })
  .post(
    '/v1/event_subscriptions/:event_subscription_token/recover',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.recoverEventSubscriptionParams,
      query: V1Model.recoverEventSubscriptionQuery,
      body: V1Model.recoverEventSubscriptionBody,
      response: {
        202: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Event'],
        summary: 'Resend failed messages',
        description: 'Resend all failed messages since a given time.',
        operationId: 'recoverEventSubscription',
      },
    },
  )
  .post(
    '/v1/event_subscriptions/:event_subscription_token/replay_missing',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.replayMissingEventSubscriptionParams,
      query: V1Model.replayMissingEventSubscriptionQuery,
      response: {
        202: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Event'],
        summary: 'Replay missing messages',
        description:
          'Replays messages to the endpoint. Only messages that were created on or after `begin` will be sent. Messages that were previously sent to the endpoint are not resent.\nMessage will be retried if endpoint responds with a non-2xx status code. See [Retry Schedule](https://docs.lithic.com/docs/events-api#retry-schedule) for details.\n',
        operationId: 'replayMissingEventSubscription',
      },
    },
  )
  .get('/v1/event_subscriptions/:event_subscription_token/secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEventSubscriptionSecretParams,
    response: {
      200: V1Model.getEventSubscriptionSecretResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Event'],
      summary: 'Get event subscription secret',
      description: 'Get the secret for an event subscription.',
      operationId: 'getEventSubscriptionSecret',
    },
  })
  .post('/v1/event_subscriptions/:event_subscription_token/secret/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.rotateEventSubscriptionSecretParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Event'],
      summary: 'Rotate event subscription secret',
      description:
        'Rotate the secret for an event subscription. The previous secret will be valid for the next 24 hours.\n',
      operationId: 'rotateEventSubscriptionSecret',
    },
  })
  .get('/v1/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getEventsQuery,
    response: { 200: V1Model.getEventsResponse200, 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['Event'],
      summary: 'List events',
      description: 'List all events.',
      operationId: 'getEvents',
    },
  })
  .get('/v1/events/:event_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEventParams,
    response: { 200: 'Event', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Event'],
      summary: 'Get event',
      description: 'Get an event.',
      operationId: 'getEvent',
    },
  })
  .get('/v1/events/:event_token/attempts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMessageAttemptsForEventParams,
    query: V1Model.getMessageAttemptsForEventQuery,
    response: {
      200: V1Model.getMessageAttemptsForEventResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Event'],
      summary: 'List message attempts for an event',
      description: 'List all the message attempts for a given event.',
      operationId: 'getMessageAttemptsForEvent',
    },
  })
  .post(
    '/v1/events/:event_token/event_subscriptions/:event_subscription_token/resend',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.resendEventParams,
      body: V1Model.resendEventBody,
      response: {
        202: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Event'],
        summary: 'Resend event',
        description: 'Resend an event to an event subscription.',
        operationId: 'resendEvent',
      },
    },
  )
  .post('/v1/blockchain_recipients', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlockchainRecipientRequest',
    response: {
      200: 'BlockchainRecipient',
      201: 'BlockchainRecipient',
      400: 'Error',
      401: 'Error',
      409: 'CreateCryptoAddressErrorResponse',
      429: 'Error',
    },
    detail: {
      tags: ['Blockchain Recipient'],
      summary: 'Create blockchain recipient',
      description:
        'Register a blockchain address as a withdrawal destination for a financial account\n\nThe recipient is created with a `PENDING` verification state and cannot receive a payout until\nscreening of the address completes. Registering an address that is already registered to the same\nfinancial account returns the existing recipient and its current verification state, rather than\ncreating a second one\n',
      operationId: 'createBlockchainRecipient',
    },
  })
  .get('/v1/blockchain_recipients/:blockchain_recipient_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBlockchainRecipientParams,
    response: {
      200: 'BlockchainRecipient',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Blockchain Recipient'],
      summary: 'Get blockchain recipient',
      description:
        'Get a blockchain recipient by token\n\nUse this to poll the `verification_state` after registering an address: a recipient cannot receive\na payout until screening completes and moves it out of `PENDING`\n',
      operationId: 'getBlockchainRecipient',
    },
  })
  .get('/v1/external_bank_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchExternalBankAccountsQuery,
    response: { 200: 'BankAccountsApiResponse', 400: 'Error', 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['External Bank Account'],
      summary: 'List external bank accounts',
      description: 'List all the external bank accounts for the provided search criteria.',
      operationId: 'searchExternalBankAccounts',
    },
  })
  .post('/v1/external_bank_accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createExternalBankAccountBody,
    response: {
      201: 'BankAccountApiResponse',
      400: 'Error',
      401: 'Error',
      409: 'CreateExternalBankAccountErrorResponse',
      429: 'Error',
    },
    detail: {
      tags: ['External Bank Account'],
      summary: 'Create external bank account',
      description: 'Creates an external bank account within a program or Lithic account.',
      operationId: 'createExternalBankAccount',
    },
  })
  .get('/v1/external_bank_accounts/:external_bank_account_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExternalBankAccountByTokenParams,
    response: {
      200: 'BankAccountApiResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Bank Account'],
      summary: 'Get external bank account by token',
      description: 'Get the external bank account by token.',
      operationId: 'getExternalBankAccountByToken',
    },
  })
  .patch('/v1/external_bank_accounts/:external_bank_account_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchExternalBankAccountByTokenParams,
    body: 'UpdateBankAccountApiRequest',
    response: {
      200: 'BankAccountApiResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Bank Account'],
      summary: 'Update external bank account',
      description: 'Update the external bank account by token.',
      operationId: 'patchExternalBankAccountByToken',
    },
  })
  .post(
    '/v1/external_bank_accounts/:external_bank_account_token/micro_deposits',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.verifyExternalBankAccountByMicroDepositsParams,
      body: 'MicroDepositVerificationRequest',
      response: {
        200: 'BankAccountApiResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['External Bank Account'],
        summary: 'Verify external bank account via micro deposit amounts',
        description: 'Verify the external bank account by providing the micro deposit amounts.',
        operationId: 'verifyExternalBankAccountByMicroDeposits',
      },
    },
  )
  .post('/v1/external_bank_accounts/:external_bank_account_token/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.pauseExternalBankAccountParams,
    response: {
      200: 'BankAccountApiResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Bank Account'],
      summary: 'Pause external bank account',
      description: 'Pause an external bank account\n',
      operationId: 'pauseExternalBankAccount',
    },
  })
  .post(
    '/v1/external_bank_accounts/:external_bank_account_token/retry_micro_deposits',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.retryMicroDepositParams,
      body: 'RetryMicroDepositVerificationRequest',
      response: {
        200: 'BankAccountApiResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['External Bank Account'],
        summary: 'Retry external bank account via micro deposit',
        description: 'Retry external bank account micro deposit verification.',
        operationId: 'retryMicroDeposit',
      },
    },
  )
  .post(
    '/v1/external_bank_accounts/:external_bank_account_token/retry_prenote',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.retryPrenoteParams,
      body: 'RetryPrenoteVerificationRequest',
      response: {
        200: 'BankAccountApiResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['External Bank Account'],
        summary: 'Retry external bank account via prenote',
        description: 'Retry external bank account prenote verification.',
        operationId: 'retryPrenote',
      },
    },
  )
  .post(
    '/v1/external_bank_accounts/:external_bank_account_token/set_verification_method',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.setVerificationMethodParams,
      body: 'SetVerificationMethodRequest',
      response: {
        200: 'BankAccountApiResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['External Bank Account'],
        summary: 'Set verification method',
        description:
          'Update the verification method for an external bank account. Verification method can only be updated\nif the `verification_state` is `PENDING`.\n',
        operationId: 'setVerificationMethod',
      },
    },
  )
  .post('/v1/external_bank_accounts/:external_bank_account_token/unpause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unpauseExternalBankAccountParams,
    response: {
      200: 'BankAccountApiResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Bank Account'],
      summary: 'Unpause external bank account',
      description: 'Unpause an external bank account\n',
      operationId: 'unpauseExternalBankAccount',
    },
  })
  .get('/v1/credit_products/:credit_product_token/extended_credit', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExtendedCreditParams,
    response: { 200: 'ExtendedCredit', 401: 'Error', 404: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Credit Product'],
      summary: 'Get extended credit',
      description: 'Get the extended credit for a given credit product under a program',
      operationId: 'getExtendedCredit',
    },
  })
  .get('/v1/credit_products/:credit_product_token/prime_rates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPrimeRatesParams,
    query: V1Model.getPrimeRatesQuery,
    response: { 200: 'PrimeRatesResponse', 401: 'Error', 404: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Credit Product'],
      summary: 'Get Credit Product Prime Rates',
      operationId: 'getPrimeRates',
    },
  })
  .post('/v1/credit_products/:credit_product_token/prime_rates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createPrimeRatesParams,
    body: 'InterestRate',
    response: { 202: t.Void(), 401: 'Error', 404: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Credit Product'],
      summary: 'Post Credit Product Prime Rate',
      operationId: 'createPrimeRates',
    },
  })
  .get('/v1/financial_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getFinancialAccountsQuery,
    response: {
      200: 'FinancialAccountsResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Financial Account'],
      summary: 'List financial accounts',
      description:
        'Retrieve information on your financial accounts including routing and account number.',
      operationId: 'getFinancialAccounts',
    },
  })
  .post('/v1/financial_accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createFinancialAccountHeaders,
    body: 'CreateFinancialAccountRequest',
    response: {
      200: 'FinancialAccountResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Financial Account'],
      summary: 'Create financial account',
      description: 'Create a new financial account',
      operationId: 'createFinancialAccount',
    },
  })
  .get('/v1/financial_accounts/:financial_account_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFinancialAccountByTokenParams,
    response: {
      200: 'FinancialAccountResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Financial Account'],
      summary: 'Get financial account',
      description: 'Get a financial account',
      operationId: 'getFinancialAccountByToken',
    },
  })
  .patch('/v1/financial_accounts/:financial_account_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFinancialAccountByTokenParams,
    body: 'UpdateFinancialAccountRequest',
    response: {
      200: 'FinancialAccountResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Financial Account'],
      summary: 'Update financial account',
      description: 'Update a financial account',
      operationId: 'updateFinancialAccountByToken',
    },
  })
  .get('/v1/financial_accounts/:financial_account_token/balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBalanceParams,
    query: V1Model.getBalanceQuery,
    response: {
      200: V1Model.getBalanceResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Get balances',
      description: 'Get the balances for a given financial account.',
      operationId: 'getBalance',
    },
  })
  .get('/v1/financial_accounts/:financial_account_token/open_to_buy', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOpenToBuyParams,
    response: {
      200: 'OpenToBuy',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Get open to buy',
      description:
        'Get the funds available for card spend backed by a given Security Account, along with the\nbalances that amount is derived from.\n\nOpen to buy is the amount Lithic authorizes card spend against. It is not a stored balance,\nso it is recalculated on every request from the Security Account, the funds held against spend\nLithic has already paid out to the networks on your behalf, and the spend that has not yet been\ncollected. The accounts that feed the calculation depend on your program setup, so\n`summary.settled_funds` is `null` outside Commercial Charge.\n\nSupported for Commercial Charge, Dynamic Reserve, and Secured Charge programs. Returns `404`\nif `financial_account_token` is not a Security Account you own, or if your program setup does\nnot use an open to buy calculation.\n',
      operationId: 'getOpenToBuy',
    },
  })
  .get('/v1/financial_accounts/:financial_account_token/credit_configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountCreditConfigurationParams,
    response: {
      200: 'FinancialAccountCreditConfigResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Financial Account'],
      summary: 'Get account credit configuration',
      description: "Get an Account's credit configuration",
      operationId: 'getAccountCreditConfiguration',
    },
  })
  .patch(
    '/v1/financial_accounts/:financial_account_token/credit_configuration',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.patchAccountCreditConfigurationParams,
      body: 'FinancialAccountCreditConfigRequest',
      response: {
        200: 'FinancialAccountCreditConfigResponse',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Financial Account'],
        summary: 'Update account credit configuration',
        description:
          "Update an account's credit configuration. A credit product can only be\nattached while the financial account is in the `PENDING` state; once a\ncredit product has been assigned the account transitions to `OPEN` and\n`credit_product_token` can no longer be changed",
        operationId: 'patchAccountCreditConfiguration',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/financial_transactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getFinancialTransactionsParams,
      query: V1Model.getFinancialTransactionsQuery,
      response: {
        200: V1Model.getFinancialTransactionsResponse200,
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Financial Account'],
        summary: 'List financial transactions',
        description: 'List the financial transactions for a given financial account.',
        operationId: 'getFinancialTransactions',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/financial_transactions/:financial_transaction_token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getFinancialTransactionByTokenParams,
      response: {
        200: 'FinancialAccountTransaction',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Financial Account'],
        summary: 'Get financial transaction',
        description: 'Get the financial transaction for the provided token.',
        operationId: 'getFinancialTransactionByToken',
      },
    },
  )
  .post(
    '/v1/financial_accounts/:financial_account_token/register_account_number',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.registerAccountNumberParams,
      body: 'RegisterAccountNumberRequest',
      response: {
        200: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Financial Account'],
        summary: 'Register Account Number',
        description: 'Register account number',
        operationId: 'registerAccountNumber',
      },
    },
  )
  .get('/v1/financial_accounts/:financial_account_token/holds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFinancialAccountHoldsParams,
    query: V1Model.getFinancialAccountHoldsQuery,
    response: { 200: 'HoldsResponse', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Hold'],
      summary: 'List holds',
      description: 'List holds for a financial account.',
      operationId: 'getFinancialAccountHolds',
    },
  })
  .post('/v1/financial_accounts/:financial_account_token/holds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createHoldParams,
    body: 'CreateHoldRequest',
    response: { 201: 'HoldTransaction', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Hold'],
      summary: 'Create hold',
      description:
        'Create a hold on a financial account. Holds reserve funds by moving them\nfrom available to pending balance. They can be resolved via settlement\n(linked to a payment or book transfer), voiding, or expiration.\n',
      operationId: 'createHold',
    },
  })
  .get('/v1/holds/:hold_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getHoldParams,
    response: { 200: 'HoldTransaction', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Hold'],
      summary: 'Get hold',
      description: 'Get hold by token.',
      operationId: 'getHold',
    },
  })
  .post('/v1/holds/:hold_token/void', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.voidHoldParams,
    body: 'VoidHoldRequest',
    response: { 200: 'HoldTransaction', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Hold'],
      summary: 'Void hold',
      description:
        'Void an active hold. This returns the held funds from pending back to\navailable balance. Only holds in PENDING status can be voided.\n',
      operationId: 'voidHold',
    },
  })
  .get('/v1/financial_accounts/:financial_account_token/statements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getStatementsParams,
    query: V1Model.getStatementsQuery,
    response: {
      200: 'StatementsResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Statements'],
      summary: 'List statements',
      description: 'List the statements for a given financial account.',
      operationId: 'getStatements',
    },
  })
  .get(
    '/v1/financial_accounts/:financial_account_token/statements/:statement_token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getStatementParams,
      response: {
        200: 'StatementResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Get statement by token',
        description: 'Get a specific statement for a given financial account.',
        operationId: 'getStatement',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/statements/:statement_token/line_items',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getStatementLineItemsParams,
      query: V1Model.getStatementLineItemsQuery,
      response: {
        200: 'StatementLineItemsResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'List line items for a statement',
        description: 'List the line items for a given statement within a given financial account.',
        operationId: 'getStatementLineItems',
      },
    },
  )
  .get('/v1/financial_accounts/:financial_account_token/loan_tapes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getLoanTapesParams,
    query: V1Model.getLoanTapesQuery,
    response: {
      200: 'LoanTapesResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Statements'],
      summary: 'List loan tapes',
      description: 'List the loan tapes for a given financial account.',
      operationId: 'getLoanTapes',
    },
  })
  .get(
    '/v1/financial_accounts/:financial_account_token/loan_tapes/:loan_tape_token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getLoanTapeParams,
      response: {
        200: 'LoanTapeResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Get loan tape by token',
        description: 'Get a specific loan tape for a given financial account.',
        operationId: 'getLoanTape',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/loan_tape_configuration',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getLoanTapeConfigurationParams,
      response: {
        200: 'LoanTapeConfiguration',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Get loan tape configuration',
        description: 'Get the loan tape configuration for a given financial account.',
        operationId: 'getLoanTapeConfiguration',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/installment_plans',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInstallmentPlansParams,
      query: V1Model.getInstallmentPlansQuery,
      response: {
        200: 'InstallmentPlansResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'List installment plans',
        description: 'List the installment plans for a given financial account.',
        operationId: 'getInstallmentPlans',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/installment_plans/:installment_plan_token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInstallmentPlanParams,
      response: {
        200: 'InstallmentPlanResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Get installment plan by token',
        description: 'Get a specific installment plan for a given financial account.',
        operationId: 'getInstallmentPlan',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/installment_plans/:installment_plan_token/statements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInstallmentPlanStatementsParams,
      query: V1Model.getInstallmentPlanStatementsQuery,
      response: {
        200: 'InstallmentPlanStatementsResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'List installment plan statements',
        description: 'List the statement snapshots for a given installment plan.',
        operationId: 'getInstallmentPlanStatements',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/installment_plans/:installment_plan_token/statements/:statement_token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInstallmentPlanStatementParams,
      response: {
        200: 'InstallmentPlanStatementResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Get installment plan statement by token',
        description: 'Get a specific statement snapshot for a given installment plan.',
        operationId: 'getInstallmentPlanStatement',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/interest_tier_schedule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.listInterestTierSchedulesParams,
      query: V1Model.listInterestTierSchedulesQuery,
      response: {
        200: 'TierScheduleResponse',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'List interest tier schedules',
        description:
          'List interest tier schedules for a financial account with optional date filtering.\n\nIf no date parameters are provided, returns all tier schedules.\nIf date parameters are provided, uses filtering to return matching schedules (max 100).\n- for_date: Returns exact match (takes precedence over other dates)\n- before_date: Returns schedules with effective_date <= before_date\n- after_date: Returns schedules with effective_date >= after_date\n- Both before_date and after_date: Returns schedules in range',
        operationId: 'listInterestTierSchedules',
      },
    },
  )
  .post(
    '/v1/financial_accounts/:financial_account_token/interest_tier_schedule',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.createInterestTierScheduleParams,
      body: 'TierScheduleEntry',
      response: {
        201: 'TierScheduleEntry',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Create interest tier schedule',
        description: 'Create a new interest tier schedule entry for a supported financial account',
        operationId: 'createInterestTierSchedule',
      },
    },
  )
  .get(
    '/v1/financial_accounts/:financial_account_token/interest_tier_schedule/:effective_date',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInterestTierScheduleParams,
      response: {
        200: 'TierScheduleEntry',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Get interest tier schedule',
        description: 'Get a specific interest tier schedule by effective date',
        operationId: 'getInterestTierSchedule',
      },
    },
  )
  .put(
    '/v1/financial_accounts/:financial_account_token/interest_tier_schedule/:effective_date',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateInterestTierScheduleParams,
      body: 'UpdateTierScheduleEntryRequest',
      response: {
        200: 'TierScheduleEntry',
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Update interest tier schedule',
        description: 'Update an existing interest tier schedule',
        operationId: 'updateInterestTierSchedule',
      },
    },
  )
  .delete(
    '/v1/financial_accounts/:financial_account_token/interest_tier_schedule/:effective_date',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteInterestTierScheduleParams,
      response: {
        204: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Statements'],
        summary: 'Delete interest tier schedule',
        description:
          "Delete an interest tier schedule entry.\n\nReturns:\n- 400 Bad Request: Invalid effective_date format OR attempting to delete the earliest\n  tier schedule entry for a non-PENDING account\n- 404 Not Found: Tier schedule entry not found for the given effective_date OR ledger account not found\n\nNote: PENDING accounts can delete the earliest tier schedule entry (account hasn't opened yet).\nActive/non-PENDING accounts cannot delete the earliest entry to prevent orphaning the account.\n\nIf the deleted tier schedule has a past effective_date and the account is ACTIVE,\nthe loan tape rebuild configuration will be updated to trigger rebuilds from that date.",
        operationId: 'deleteInterestTierSchedule',
      },
    },
  )
  .post('/v1/financial_accounts/:financial_account_token/update_status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFinancialAccountStatusParams,
    body: 'UpdateFinancialAccountStatusRequest',
    response: {
      200: 'FinancialAccountResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Financial Account'],
      summary: 'Update financial account status',
      description: 'Update financial account status',
      operationId: 'updateFinancialAccountStatus',
    },
  })
  .get('/v1/account_activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAccountActivityQuery,
    response: {
      200: 'BaseTransactionsResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Financial Account'],
      summary: 'List Account Activity',
      description: 'Retrieve a list of transactions across all public accounts.',
      operationId: 'listAccountActivity',
    },
  })
  .get('/v1/account_activity/:transaction_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountActivityParams,
    response: {
      200: 'BaseTransactionResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Financial Account'],
      summary: 'Get Single Transaction from Account Activity',
      description: 'Retrieve a single transaction',
      operationId: 'getAccountActivity',
    },
  })
  .get('/v1/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchPaymentsQuery,
    response: { 200: V1Model.searchPaymentsResponse200, 400: 'Error', 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['Payment'],
      summary: 'List payments',
      description: 'List all the payments for the provided search criteria.',
      operationId: 'searchPayments',
    },
  })
  .post('/v1/payments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePaymentRequest',
    response: {
      202: 'PostPaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Payment'],
      summary: 'Create payment',
      description:
        'Initiates an ACH payment between a financial account and an external bank account.\n\nThis endpoint originates on the ACH rail only. To send a stablecoin payout, use the\n[Create stablecoin payment](https://docs.lithic.com/reference/createstablecoinpayment)\nendpoint. Payments on every rail are read back through\n[List payments](https://docs.lithic.com/reference/searchpayments).\n',
      operationId: 'createPayment',
    },
  })
  .post('/v1/payments/stablecoin', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateStablecoinPaymentRequest',
    response: {
      202: 'PostPaymentResponse',
      400: 'Error',
      401: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Payment'],
      summary: 'Create stablecoin payment',
      description:
        "Initiates a stablecoin payout from a financial account to a registered blockchain recipient.\n\nThe recipient must have been registered with\n[Create blockchain recipient](https://docs.lithic.com/reference/createblockchainrecipient) and\nhave completed address screening — only a recipient in the `ENABLED` verification state can\nreceive a payout. The destination address and chain come from the recipient, so they are not\nsupplied here.\n\nOnly payouts are initiated through this endpoint. Stablecoin pay-ins are credited from\non-chain deposits to a financial account's deposit address and are not created through the\nAPI. Funds are placed on hold when the payout is initiated, and a payout that fails on chain\nreverses that hold. A payout cannot be cancelled once it has been submitted on chain.\n\nThis endpoint is only available to stablecoin-enabled programs. Contact your customer success\nmanager to learn more.\n",
      operationId: 'createStablecoinPayment',
    },
  })
  .get('/v1/payments/:payment_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPaymentByTokenParams,
    response: { 200: 'PaymentTransaction', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Payment'],
      summary: 'Get payment by token',
      description: 'Get the payment by token.',
      operationId: 'getPaymentByToken',
    },
  })
  .post('/v1/payments/:payment_token/retry', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.retryPaymentParams,
    body: 'RetryPaymentRequest',
    response: {
      202: 'PostPaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Payment'],
      summary: 'Retry payment',
      description: 'Retry an origination which has been returned.',
      operationId: 'retryPayment',
    },
  })
  .post('/v1/payments/:payment_token/return', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.returnPaymentParams,
    body: 'PaymentReturnRequest',
    response: {
      202: 'PaymentTransaction',
      400: V1Model.returnPaymentResponse400,
      401: 'Error',
      404: V1Model.returnPaymentResponse404,
      412: V1Model.returnPaymentResponse412,
      429: 'Error',
    },
    detail: {
      tags: ['Payment'],
      summary: 'Return payment',
      description:
        'Return an ACH payment with a specified return reason code. Returns must be initiated\nwithin the time window specified by NACHA rules for each return code (typically 2 banking\ndays for most codes, 60 calendar days for unauthorized debits). For a complete list of\nreturn codes and their meanings, see the [ACH Return Reasons documentation](https://docs.lithic.com/docs/ach-overview#ach-return-reasons).\n\nNote:\n  * This endpoint does not modify the state of the financial account associated with the payment. If you would like to change the account state, use the [Update financial account status](https://docs.lithic.com/reference/updatefinancialaccountstatus) endpoint.\n  * By default this endpoint is not enabled for your account. Please contact your implementations manager to enable this feature.\n',
      operationId: 'returnPayment',
    },
  })
  .get('/v1/reports/settlement/details/:report_date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSettlementDetailsParams,
    query: V1Model.getSettlementDetailsQuery,
    response: {
      200: V1Model.getSettlementDetailsResponse200,
      400: 'Error',
      401: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Settlement Report'],
      summary: 'List settlement details',
      description: 'List details.',
      operationId: 'getSettlementDetails',
    },
  })
  .get('/v1/reports/settlement/summary/:report_date', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSummaryParams,
    response: {
      200: 'SettlementReport',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Settlement Report'],
      summary: 'Get settlement summary',
      description:
        'Get the settlement report for a specified report date. Not available in sandbox.',
      operationId: 'getSummary',
    },
  })
  .get('/v1/reports/settlement/network_totals', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listNetworkTotalsQuery,
    response: { 200: 'NetworkTotalsList', 400: 'Error', 401: 'Error', 422: 'Error', 429: 'Error' },
    detail: {
      tags: ['Settlement Report'],
      summary: 'List network totals',
      description: 'List network total records with optional filters. Not available in sandbox.',
      operationId: 'listNetworkTotals',
    },
  })
  .get('/v1/reports/settlement/network_totals/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getNetworkTotalParams,
    response: {
      200: 'NetworkTotal',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Settlement Report'],
      summary: 'Get network total',
      description: 'Retrieve a specific network total record by token. Not available in sandbox.',
      operationId: 'getNetworkTotal',
    },
  })
  .get('/v1/responder_endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getResponderEndpointsQuery,
    response: {
      200: V1Model.getResponderEndpointsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Responder Endpoints'],
      summary: 'Check the status of a responder endpoint',
      operationId: 'getResponderEndpoints',
    },
  })
  .post('/v1/responder_endpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postResponderEndpointsBody,
    response: {
      200: V1Model.postResponderEndpointsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Responder Endpoints'],
      summary: 'Enroll a responder endpoint',
      operationId: 'postResponderEndpoints',
    },
  })
  .delete('/v1/responder_endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.deleteResponderEndpointQuery,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Responder Endpoints'],
      summary: 'Disenroll a responder endpoint',
      operationId: 'deleteResponderEndpoint',
    },
  })
  .get('/v1/ip_ranges', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getIpRangesResponse200, 429: 'Error' },
    detail: {
      tags: ['Responder Endpoints'],
      summary: 'List Lithic IP ranges',
      description:
        'Returns the IP addresses Lithic sends responder requests from (Auth Stream Access, 3DS decisioning, and tokenization decisioning), so you can allowlist them in your firewall. Each environment returns its own set of addresses. Lithic announces new addresses at least 30 days before sending traffic from them. Event webhooks are not sent from these addresses',
      operationId: 'getIpRanges',
    },
  })
  .post('/v1/simulate/authorization_advice', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateAuthorizationAdviceBody,
    response: {
      201: V1Model.postSimulateAuthorizationAdviceResponse201,
      400: 'Error',
      401: 'Error',
      422: V1Model.postSimulateAuthorizationAdviceResponse422,
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'Simulate authorization advice',
      description:
        'Simulates an authorization advice from the card network as if it came from a merchant acquirer. An authorization advice changes the pending amount of the transaction.\n',
      operationId: 'postSimulateAuthorizationAdvice',
    },
  })
  .post('/v1/simulate/authorize', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateAuthorizeBody,
    response: {
      201: V1Model.postSimulateAuthorizeResponse201,
      400: 'Error',
      401: 'Error',
      422: V1Model.postSimulateAuthorizeResponse422,
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'Simulate authorization',
      description:
        'Simulates an authorization request from the card network as if it came from a merchant acquirer.\nIf you are configured for ASA, simulating authorizations requires your ASA client to be set up properly, i.e. be able to respond to the ASA request with a valid JSON. For users that are not configured for ASA, a daily transaction limit of $5000 USD is applied by default. You can update this limit via the [update account](https://docs.lithic.com/reference/patchaccountbytoken) endpoint.\n',
      operationId: 'postSimulateAuthorize',
    },
  })
  .post('/v1/simulate/clearing', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateClearingBody,
    response: {
      201: V1Model.postSimulateClearingResponse201,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'Simulate clearing',
      description:
        'Clears an existing authorization, either debit or credit. After this event, the transaction transitions from `PENDING` to `SETTLED` status.\n\nIf `amount` is not set, the full amount of the transaction will be cleared. This endpoint may be called multiple times against the same authorization to simulate a multiple-completion scenario, with each call creating a separate clearing event.\n',
      operationId: 'postSimulateClearing',
    },
  })
  .post('/v1/simulate/credit_authorization_advice', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateCreditAuthorizationAdviceBody,
    response: {
      201: V1Model.postSimulateCreditAuthorizationAdviceResponse201,
      400: 'Error',
      401: 'Error',
      422: V1Model.postSimulateCreditAuthorizationAdviceResponse422,
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'Simulate credit authorization advice',
      description:
        'Simulates a credit authorization advice from the card network.\nThis message indicates that the network approved a credit authorization on your behalf.\n',
      operationId: 'postSimulateCreditAuthorizationAdvice',
    },
  })
  .post(
    '/v1/simulate/event_subscriptions/:event_subscription_token/send_example',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sendEventSubscriptionExampleParams,
      body: V1Model.sendEventSubscriptionExampleBody,
      response: {
        202: t.Void(),
        400: 'Error',
        401: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'Error',
      },
      detail: {
        tags: ['Event'],
        summary: 'Send event type example message',
        description: 'Send an example message for event.',
        operationId: 'sendEventSubscriptionExample',
      },
    },
  )
  .post('/v1/simulate/payments/receipt', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateReceiptRequest',
    response: {
      200: 'SimulatePaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Payment'],
      summary: 'Simulate receipt',
      description: 'Simulates a receipt of a Payment.',
      operationId: 'simulatePaymentsReceipt',
    },
  })
  .post('/v1/simulate/payments/release', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateOriginationReleaseRequest',
    response: {
      200: 'SimulatePaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Payment'],
      summary: 'Simulate release payment',
      description: 'Simulates a release of a Payment.',
      operationId: 'simulatePaymentsRelease',
    },
  })
  .post('/v1/simulate/payments/return', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateOriginationReturnRequest',
    response: {
      200: 'SimulatePaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Payment'],
      summary: 'Simulate return payment',
      description: 'Simulates a return of a Payment.',
      operationId: 'simulatePaymentsReturn',
    },
  })
  .post('/v1/simulate/payments/:payment_token/action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.simulatePaymentActionParams,
    body: 'SimulateActionRequest',
    response: {
      200: 'SimulatePaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Payment'],
      summary: 'Simulate payment lifecycle event',
      description: 'Simulate payment lifecycle event',
      operationId: 'simulatePaymentAction',
    },
  })
  .post('/v1/simulate/return', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateReturnBody,
    response: {
      201: V1Model.postSimulateReturnResponse201,
      400: 'Error',
      401: 'Error',
      422: V1Model.postSimulateReturnResponse422,
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'Simulate return',
      description:
        'Returns, or refunds, an amount back to a card. Returns simulated via this endpoint clear immediately, without prior authorization, and result in a `SETTLED` transaction status.\n',
      operationId: 'postSimulateReturn',
    },
  })
  .post('/v1/simulate/return_reversal', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateReturnReversalBody,
    response: {
      201: V1Model.postSimulateReturnReversalResponse201,
      400: 'Error',
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'Simulate return reversal',
      description:
        'Reverses a return, i.e. a credit transaction with a `SETTLED` status. Returns can be financial credit authorizations, or credit authorizations that have cleared.\n',
      operationId: 'postSimulateReturnReversal',
    },
  })
  .post('/v1/simulate/tokenizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateTokenizationsBody,
    response: {
      201: 'Tokenization',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: "Simulate a card's tokenization",
      description:
        "This endpoint is used to simulate a card's tokenization in the Digital Wallet and merchant tokenization ecosystem.\n",
      operationId: 'postSimulateTokenizations',
    },
  })
  .post('/v1/simulate/void', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateVoidBody,
    response: {
      201: V1Model.postSimulateVoidResponse201,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'Simulate void',
      description:
        'Voids a pending authorization. If `amount` is not set, the full amount will be voided. Can be used on partially voided transactions but not partially cleared transactions. _Simulating an authorization expiry on credit authorizations or credit authorization advice is not currently supported but will be added soon._\n',
      operationId: 'postSimulateVoid',
    },
  })
  .post('/v1/simulate/account_holders/enrollment_review', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateEnrollmentReviewRequest',
    response: {
      200: 'AccountHolderResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account Holder'],
      summary: "Simulate an account holder's enrollment review",
      description:
        ' Simulates an enrollment review for an account holder. This endpoint is only applicable for workflows that may required intervention such as `KYB_BASIC`. ',
      operationId: 'simulateAccountHolderEnrollmentReview',
    },
  })
  .post('/v1/simulate/account_holders/enrollment_document_review', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateEnrollmentDocumentReviewRequest',
    response: {
      200: 'Document',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Account Holder'],
      summary: "Simulate an account holder document upload's review",
      description: 'Simulates a review for an account holder document upload.',
      operationId: 'simulateAccountHolderEnrollmentDocumentReview',
    },
  })
  .get('/v1/status', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getStatusResponse200, 429: 'Error' },
    detail: {
      tags: ['Status'],
      summary: 'API status check',
      description: 'Status of api',
      operationId: 'getStatus',
      security: [{}],
    },
  })
  .post('/v1/three_ds_authentication/simulate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateAuthenticationRequest',
    response: {
      201: V1Model.postSimulateAuthenticationResponse201,
      400: 'Error',
      401: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['3DS'],
      summary: 'Simulate 3DS authentication',
      description:
        "Simulates a 3DS authentication request from the payment network as if it came from an ACS. If you're configured for 3DS Customer Decisioning, simulating authentications requires your customer decisioning endpoint to be set up properly (respond with a valid JSON). If the authentication decision is to challenge, ensure that the account holder associated with the card transaction has a valid phone number configured to receive the OTP code via SMS. ",
      operationId: 'postSimulateAuthentication',
    },
  })
  .post('/v1/three_ds_decisioning/simulate/enter_otp', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postSimulateEnterOtpBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['3DS'],
      summary: 'Simulate entering OTP into 3DS Challenge UI',
      description:
        'Endpoint for simulating entering OTP into 3DS Challenge UI. A call to [/v1/three_ds_authentication/simulate](https://docs.lithic.com/reference/postsimulateauthentication) that resulted in triggered SMS-OTP challenge must precede. Only a single attempt is supported; upon entering OTP, the challenge is either approved or declined.',
      operationId: 'postSimulateEnterOtp',
    },
  })
  .get('/v1/three_ds_authentication/:three_ds_authentication_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getThreeDsAuthenticationByTokenParams,
    response: { 200: 'Authentication', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['3DS'],
      summary: 'Get 3DS authentication',
      description: 'Get 3DS Authentication by token',
      operationId: 'getThreeDsAuthenticationByToken',
    },
  })
  .get('/v1/three_ds_decisioning/secret', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getThreeDsDecisioningSecretResponse200, 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['3DS'],
      summary: 'Retrieve the 3DS Decisioning HMAC secret key',
      description:
        'Retrieve the 3DS Decisioning HMAC secret key. If one does not exist for your program yet, calling this endpoint will create one for you. The headers (which you can use to verify 3DS Decisioning requests) will begin appearing shortly after calling this endpoint for the first time. See [this page](https://docs.lithic.com/docs/3ds-decisioning#3ds-decisioning-hmac-secrets) for more detail about verifying 3DS Decisioning requests.\n',
      operationId: 'getThreeDsDecisioningSecret',
    },
  })
  .post('/v1/three_ds_decisioning/secret/rotate', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['3DS'],
      summary: 'Rotate the 3DS Decisioning HMAC secret key',
      description:
        'Generate a new 3DS Decisioning HMAC secret key. The old secret key will be deactivated 24 hours after a successful request to this endpoint. Make a [`GET /three_ds_decisioning/secret`](https://docs.lithic.com/reference/getthreedsdecisioningsecret) request to retrieve the new secret key.\n',
      operationId: 'rotateThreeDsDecisioningSecret',
    },
  })
  .post('/v1/three_ds_decisioning/challenge_response', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChallengeResponse',
    response: {
      200: t.Void(),
      400: t.Void(),
      404: t.Void(),
      422: 'ChallengeResponseUnprocessable',
      500: t.Void(),
    },
    detail: {
      tags: ['3DS'],
      summary: 'Respond to a Challenge Request',
      description:
        "Card program's response to a 3DS Challenge Request.\nChallenge Request is emitted as a webhook [three_ds_authentication.challenge](https://docs.lithic.com/reference/threedsauthenticationchallengewebhook) and your Card Program needs to be configured with Out of Band (OOB) Challenges in order to receive it (see https://docs.lithic.com/docs/3ds-challenge-flow for more information).",
      operationId: 'postThreeDsChallengeResponse',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/v1/tokenization_decisioning/secret', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getTokenizationDecisioningSecretResponse200,
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Retrieve the Tokenization Decisioning HMAC secret key',
      description:
        'Retrieve the Tokenization Decisioning secret key. If one does not exist your program yet, calling this endpoint will create one for you. The headers of the Tokenization Decisioning request will contain a hmac signature which you can use to verify requests originate from Lithic. See [this page](https://docs.lithic.com/docs/events-api#verifying-webhooks) for more detail about verifying Tokenization Decisioning requests.\n',
      operationId: 'getTokenizationDecisioningSecret',
    },
  })
  .post('/v1/tokenization_decisioning/secret/rotate', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.rotateTokenizationDecisioningSecretResponse200,
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Rotate the Tokenization Decisioning HMAC secret key',
      description:
        'Generate a new Tokenization Decisioning secret key. The old Tokenization Decisioning secret key will be deactivated 24 hours after a successful request to this endpoint.\n',
      operationId: 'rotateTokenizationDecisioningSecret',
    },
  })
  .post('/v1/cards/:card_token/tokenizations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createTokenizationParams,
    body: 'CreateTokenizationRequest',
    response: {
      201: 'Tokenization',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Create a tokenization',
      description:
        "> 🚧 Beta API\n>\n> This endpoint is in beta and subject to change.\n\nCreate a tokenization for an OPEN card. Contact your Lithic representative to configure tokenization for your program and card network.\n\nIf the status is PENDING_2FA, select an available tfa_methods entry and submit the cardholder's authentication code. An ACTIVE tokenization can then be used to create payment credentials.\n\nAdditional attempts to create the same tokenizations on a card will result in a 409 Conflict.",
      operationId: 'createTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/select_tfa_method', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.selectTfaMethodForTokenizationParams,
    body: 'SelectTfaMethodRequest',
    response: {
      200: 'SelectTfaMethodResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Select a tokenization authentication method',
      description:
        "> 🚧 Beta API\n>\n> This endpoint is in beta and subject to change.\n\nSelect an available SMS or EMAIL authentication method for a tokenization with status PENDING_2FA. Use a method returned in the tokenization's list of tfa_methods. The card network initiates delivery of the authentication code to the corresponding destination.\n\nA successful response confirms method selection, not tokenization activation. Submit the code using submit_tfa after the cardholder receives it.",
      operationId: 'selectTfaMethodForTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/submit_tfa', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitTfaForTokenizationParams,
    body: 'SubmitTfaRequest',
    response: {
      200: 'SubmitTfaResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Submit a tokenization authentication code',
      description:
        "> 🚧 Beta API\n>\n> This endpoint is in beta and subject to change.\n\nSubmit the cardholder's one-time authentication code for a tokenization with status PENDING_2FA. A successful select_tfa_method request must precede submission. Send the code as a string to preserve leading zeros.\n\nA successful response means that the network accepted the authentication code. The activation of a tokenization will occur asynchronously initiated by the card network.",
      operationId: 'submitTfaForTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/payment_credentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createPaymentCredentialsParams,
    body: 'CreatePaymentCredentialsRequest',
    response: {
      201: 'CreatePaymentCredentialsResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Create payment credentials',
      description:
        '> 🚧 Beta API\n>\n> This endpoint is in beta and subject to change.\n\nCreate payment credentials and a purchase mandate for an ACTIVE tokenization.\n\nThe credential value, expiration date, and CVV are only available in this response and cannot be retrieved later.',
      operationId: 'createPaymentCredentials',
    },
  })
  .get('/v1/tokenizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTokenizationsQuery,
    response: {
      200: V1Model.getTokenizationsResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: "Get a card's tokenizations",
      description: 'List card tokenizations',
      operationId: 'getTokenizations',
    },
  })
  .get('/v1/tokenizations/:tokenization_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTokenizationParams,
    response: { 200: 'Tokenization', 400: 'Error', 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['Tokenization'],
      summary: 'Get a single card tokenization',
      description: 'Get tokenization',
      operationId: 'getTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.pauseTokenizationParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Pause a card tokenization',
      description:
        'This endpoint is used to ask the card network to pause a tokenization. A successful response indicates that the request was successfully delivered to the card network. When the card network pauses the tokenization, the state will be updated and a tokenization.updated event will be sent. The endpoint may only be used on tokenizations with status `ACTIVE`.\nA paused token will prevent merchants from sending authorizations, and is a temporary status that can be changed.\nReach out at [lithic.com/contact](https://lithic.com/contact) for more information.',
      operationId: 'pauseTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/unpause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unpauseTokenizationParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Unpause a card tokenization',
      description:
        'This endpoint is used to ask the card network to unpause a tokenization. A successful response indicates that the request was successfully delivered to the card network. When the card network unpauses the tokenization, the state will be updated and a tokenization.updated event will be sent. The endpoint may only be used on tokenizations with status `PAUSED`.\nThis will put the tokenization in an active state, and transactions may resume.\nReach out at [lithic.com/contact](https://lithic.com/contact) for more information.',
      operationId: 'unpauseTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/deactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deactivateTokenizationParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Deactivate a card tokenization',
      description:
        'This endpoint is used to ask the card network to deactivate a tokenization. A successful response indicates that the request was successfully delivered to the card network. When the card network deactivates the tokenization, the state will be updated and a tokenization.updated event will be sent.\nAuthorizations attempted with a deactivated tokenization will be blocked and will not be forwarded to Lithic from the network. Deactivating the token is a permanent operation. If the target is a digital wallet tokenization, it will be removed from its device.\nReach out at [lithic.com/contact](https://lithic.com/contact) for more information.',
      operationId: 'deactivateTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.activateTokenizationParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Activate a card tokenization',
      description:
        'This endpoint is used to ask the card network to activate a tokenization. A successful response indicates that the request was successfully delivered to the card network. When the card network activates the tokenization, the state will be updated and a tokenization.updated event will be sent. The endpoint may only be used on digital wallet tokenizations with status `INACTIVE`, `PENDING_ACTIVATION`, or `PENDING_2FA`.\nThis will put the tokenization in an active state, and transactions will be allowed.\nReach out at [lithic.com/contact](https://lithic.com/contact) for more information.',
      operationId: 'activateTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/resend_activation_code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.resendActivationCodeForTokenizationParams,
    body: V1Model.resendActivationCodeForTokenizationBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Resend activation code for a card tokenization',
      description:
        'This endpoint is used to ask the card network to send another activation code to a cardholder that has already tried tokenizing a card. A successful response indicates that the request was successfully delivered to the card network.\nThe endpoint may only be used on Mastercard digital wallet tokenizations with status `INACTIVE`, `PENDING_ACTIVATION`, or `PENDING_2FA`. The network will send a new activation code to the one of the contact methods provided in the initial tokenization flow. If a user fails to enter the code correctly 3 times, the contact method will not be eligible for resending the activation code, and the cardholder must restart the provision process.\nReach out at [lithic.com/contact](https://lithic.com/contact) for more information.',
      operationId: 'resendActivationCodeForTokenization',
    },
  })
  .post('/v1/tokenizations/:tokenization_token/update_digital_card_art', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDigitalCardArtForTokenizationParams,
    body: V1Model.updateDigitalCardArtForTokenizationBody,
    response: {
      200: 'Tokenization',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Update digital card art for a card tokenization',
      description:
        "This endpoint is used update the digital card art for a digital wallet tokenization. A successful response indicates that the card network has updated the tokenization's art, and the tokenization's `digital_cart_art_token` field was updated.\nThe endpoint may not be used on tokenizations with status `DEACTIVATED`.\nNote that this updates the art for one specific tokenization, not all tokenizations for a card. New tokenizations for a card will be created with the art referenced in the card object's `digital_card_art_token` field.\nReach out at [lithic.com/contact](https://lithic.com/contact) for more information.",
      operationId: 'updateDigitalCardArtForTokenization',
    },
  })
  .get('/v1/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTransactionsQuery,
    response: {
      200: 'ListTransactionsResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Transaction'],
      summary: 'List card transactions',
      description:
        'List card transactions. All amounts are in the smallest unit of their respective currency (e.g., cents for USD) and inclusive of any acquirer fees.\n',
      operationId: 'getTransactions',
    },
  })
  .get('/v1/transactions/:transaction_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransactionByTokenParams,
    response: { 200: 'CardTransaction', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Transaction'],
      summary: 'Get card transaction',
      description:
        'Get a specific card transaction. All amounts are in the smallest unit of their respective currency (e.g., cents for USD).\n',
      operationId: 'getTransactionByToken',
    },
  })
  .get('/v1/transaction_monitoring/cases', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listTransactionMonitoringCasesQuery,
    response: { 200: V1Model.listTransactionMonitoringCasesResponse200, 400: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'List cases',
      description: 'Lists transaction monitoring cases, optionally filtered.',
      operationId: 'listTransactionMonitoringCases',
    },
  })
  .get('/v1/transaction_monitoring/cases/:case_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransactionMonitoringCaseParams,
    response: { 200: 'MonitoringCase', 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Get case',
      description: 'Retrieves a single transaction monitoring case.',
      operationId: 'getTransactionMonitoringCase',
    },
  })
  .patch('/v1/transaction_monitoring/cases/:case_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTransactionMonitoringCaseParams,
    body: 'UpdateCaseRequest',
    response: { 200: 'MonitoringCase', 400: 'Error2', 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Update case',
      description: 'Updates a transaction monitoring case.',
      operationId: 'updateTransactionMonitoringCase',
    },
  })
  .get('/v1/transaction_monitoring/cases/:case_token/activity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listTransactionMonitoringCaseActivityParams,
    query: V1Model.listTransactionMonitoringCaseActivityQuery,
    response: { 200: V1Model.listTransactionMonitoringCaseActivityResponse200, 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'List case activity',
      description: 'Lists the activity feed for a case.',
      operationId: 'listTransactionMonitoringCaseActivity',
    },
  })
  .get('/v1/transaction_monitoring/cases/:case_token/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listTransactionMonitoringCaseTransactionsParams,
    query: V1Model.listTransactionMonitoringCaseTransactionsQuery,
    response: { 200: V1Model.listTransactionMonitoringCaseTransactionsResponse200, 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'List case transactions',
      description: 'Lists the transactions associated with a case.',
      operationId: 'listTransactionMonitoringCaseTransactions',
    },
  })
  .get('/v1/transaction_monitoring/cases/:case_token/cards', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listTransactionMonitoringCaseCardsParams,
    response: { 200: V1Model.listTransactionMonitoringCaseCardsResponse200, 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'List case cards',
      description: 'Lists the cards involved in a case, with per-card transaction counts.',
      operationId: 'listTransactionMonitoringCaseCards',
    },
  })
  .post('/v1/transaction_monitoring/cases/:case_token/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createTransactionMonitoringCaseCommentParams,
    body: 'AddCommentRequest',
    response: { 201: 'CaseActivity', 400: 'Error2', 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Add case comment',
      description: 'Adds a comment to a case.',
      operationId: 'createTransactionMonitoringCaseComment',
    },
  })
  .delete(
    '/v1/transaction_monitoring/cases/:case_token/comments/:comment_token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteTransactionMonitoringCaseCommentParams,
      response: { 204: t.Void(), 404: 'Error2' },
      detail: {
        tags: ['Transaction Monitoring'],
        summary: 'Delete case comment',
        description: 'Deletes a comment from a case.',
        operationId: 'deleteTransactionMonitoringCaseComment',
      },
    },
  )
  .patch(
    '/v1/transaction_monitoring/cases/:case_token/comments/:comment_token',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateTransactionMonitoringCaseCommentParams,
      body: 'EditCommentRequest',
      response: { 200: 'CaseActivity', 400: 'Error2', 404: 'Error2' },
      detail: {
        tags: ['Transaction Monitoring'],
        summary: 'Update case comment',
        description: 'Edits an existing comment on a case.',
        operationId: 'updateTransactionMonitoringCaseComment',
      },
    },
  )
  .get('/v1/transaction_monitoring/cases/:case_token/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listTransactionMonitoringCaseFilesParams,
    query: V1Model.listTransactionMonitoringCaseFilesQuery,
    response: { 200: V1Model.listTransactionMonitoringCaseFilesResponse200, 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'List case files',
      description: 'Lists the files attached to a case.',
      operationId: 'listTransactionMonitoringCaseFiles',
    },
  })
  .post('/v1/transaction_monitoring/cases/:case_token/files', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createTransactionMonitoringCaseFileParams,
    body: 'CreateFileRequest',
    response: { 201: 'File', 400: 'Error2', 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Create case file',
      description:
        'Creates a file record and returns a presigned URL for uploading the file to the case.',
      operationId: 'createTransactionMonitoringCaseFile',
    },
  })
  .get('/v1/transaction_monitoring/cases/:case_token/files/:file_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransactionMonitoringCaseFileParams,
    response: { 200: 'File', 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Get case file',
      description:
        'Retrieves a single file attached to a case, including a presigned download URL when the file is ready.',
      operationId: 'getTransactionMonitoringCaseFile',
    },
  })
  .delete('/v1/transaction_monitoring/cases/:case_token/files/:file_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTransactionMonitoringCaseFileParams,
    response: { 204: t.Void(), 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Delete case file',
      description: 'Deletes a file from a case.',
      operationId: 'deleteTransactionMonitoringCaseFile',
    },
  })
  .get('/v1/transaction_monitoring/queues', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listTransactionMonitoringQueuesQuery,
    response: { 200: V1Model.listTransactionMonitoringQueuesResponse200, 400: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'List queues',
      description: 'Lists transaction monitoring queues.',
      operationId: 'listTransactionMonitoringQueues',
    },
  })
  .post('/v1/transaction_monitoring/queues', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateQueueRequest',
    response: { 201: 'Queue', 400: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Create queue',
      description: 'Creates a new queue for grouping transaction monitoring cases.',
      operationId: 'createTransactionMonitoringQueue',
    },
  })
  .get('/v1/transaction_monitoring/queues/:queue_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransactionMonitoringQueueParams,
    response: { 200: 'Queue', 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Get queue',
      description: 'Retrieves a single transaction monitoring queue.',
      operationId: 'getTransactionMonitoringQueue',
    },
  })
  .delete('/v1/transaction_monitoring/queues/:queue_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTransactionMonitoringQueueParams,
    response: { 204: t.Void(), 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Delete queue',
      description: 'Deletes a transaction monitoring queue.',
      operationId: 'deleteTransactionMonitoringQueue',
    },
  })
  .patch('/v1/transaction_monitoring/queues/:queue_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTransactionMonitoringQueueParams,
    body: 'UpdateQueueRequest',
    response: { 200: 'Queue', 400: 'Error2', 404: 'Error2' },
    detail: {
      tags: ['Transaction Monitoring'],
      summary: 'Update queue',
      description: 'Updates a transaction monitoring queue.',
      operationId: 'updateTransactionMonitoringQueue',
    },
  })
  .post('/v1/transfer', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postTransferBody,
    response: { 200: 'Transfer', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Book Transfer'],
      summary: 'Transfer funds within Lithic',
      description:
        'Transfer funds between two financial accounts or between a financial account and card',
      operationId: 'postTransfer',
    },
  })
  .get('/v1/transfer_limits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getTransferLimitsQuery,
    response: {
      200: 'TransferLimitsResponse',
      400: 'Error',
      401: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Transfer Limits'],
      summary: 'Get transfer limits',
      description: 'Get transfer limits for a specified date',
      operationId: 'getTransferLimits',
    },
  })
  .get('/v1/book_transfers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getBookTransfersQuery,
    response: {
      200: V1Model.getBookTransfersResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Book Transfer'],
      summary: 'List book transfers',
      description: 'List book transfers',
      operationId: 'getBookTransfers',
    },
  })
  .post('/v1/book_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBookTransferRequest',
    response: {
      200: 'BookTransferTransaction',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Book Transfer'],
      summary: 'Create book transfer',
      description:
        'Book transfer funds between two financial accounts or between a financial account and card',
      operationId: 'postBookTransfers',
    },
  })
  .get('/v1/book_transfers/:book_transfer_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBookTransferParams,
    response: {
      200: 'BookTransferTransaction',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Book Transfer'],
      summary: 'Get book transfer by token',
      description: 'Get book transfer by token',
      operationId: 'getBookTransfer',
    },
  })
  .post('/v1/book_transfers/:book_transfer_token/retry', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.retryBookTransferParams,
    body: 'RetryBookTransferRequest',
    response: {
      200: 'BookTransferTransaction',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Book Transfer'],
      summary: 'Retry book transfer',
      description: 'Retry a book transfer that has been declined',
      operationId: 'retryBookTransfer',
    },
  })
  .post('/v1/book_transfers/:book_transfer_token/reverse', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.reverseBookTransferParams,
    body: V1Model.reverseBookTransferBody,
    response: {
      200: 'BookTransferTransaction',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Book Transfer'],
      summary: 'Reverse book transfer',
      description: 'Reverse a book transfer',
      operationId: 'reverseBookTransfer',
    },
  })
  .get('/v1/external_payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getExternalPaymentsQuery,
    response: { 200: 'ExternalPaymentsResponse', 400: 'Error', 401: 'Error', 429: 'Error' },
    detail: {
      tags: ['External Payments'],
      summary: 'List external payments',
      description: 'List external payments',
      operationId: 'getExternalPayments',
    },
  })
  .post('/v1/external_payments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateExternalPaymentRequest',
    response: {
      200: 'ExternalPaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Payments'],
      summary: 'Create external payment',
      description: 'Create external payment',
      operationId: 'postExternalPayments',
    },
  })
  .get('/v1/external_payments/:external_payment_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getExternalPaymentParams,
    response: { 200: 'ExternalPaymentResponse', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['External Payments'],
      summary: 'Get external payment',
      description: 'Get external payment',
      operationId: 'getExternalPayment',
    },
  })
  .post('/v1/external_payments/:external_payment_token/settle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.settleExternalPaymentParams,
    body: 'ExternalPaymentActionWithProgressToRequest',
    response: {
      200: 'ExternalPaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Payments'],
      summary: 'Settle external payment',
      description: 'Settle external payment',
      operationId: 'settleExternalPayment',
    },
  })
  .post('/v1/external_payments/:external_payment_token/release', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.releaseExternalPaymentParams,
    body: 'ExternalPaymentActionRequest',
    response: {
      200: 'ExternalPaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Payments'],
      summary: 'Release external payment',
      description: 'Release external payment',
      operationId: 'releaseExternalPayment',
    },
  })
  .post('/v1/external_payments/:external_payment_token/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelExternalPaymentParams,
    body: 'ExternalPaymentActionRequest',
    response: {
      200: 'ExternalPaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Payments'],
      summary: 'Cancel external payment',
      description: 'Cancel external payment',
      operationId: 'cancelExternalPayment',
    },
  })
  .post('/v1/external_payments/:external_payment_token/reverse', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.reverseExternalPaymentParams,
    body: 'ExternalPaymentActionRequest',
    response: {
      200: 'ExternalPaymentResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['External Payments'],
      summary: 'Reverse external payment',
      description: 'Reverse external payment',
      operationId: 'reverseExternalPayment',
    },
  })
  .get('/v1/management_operations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getManagementOperationsQuery,
    response: {
      200: 'ManagementOperationTransactionsResponse',
      400: 'Error',
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Management Operations'],
      summary: 'List management operations',
      description: 'List management operations',
      operationId: 'getManagementOperations',
    },
  })
  .post('/v1/management_operations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateManagementOperationPublicRequest',
    response: {
      200: 'ManagementOperationTransaction',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Management Operations'],
      summary: 'Create management operation',
      description: 'Create management operation',
      operationId: 'postManagementOperations',
    },
  })
  .get('/v1/management_operations/:management_operation_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getManagementOperationParams,
    response: { 200: 'ManagementOperationTransaction', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Management Operations'],
      summary: 'Get management operation',
      description: 'Get management operation',
      operationId: 'getManagementOperation',
    },
  })
  .post('/v1/management_operations/:management_operation_token/reverse', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.reverseManagementOperationParams,
    body: 'ManagementOperationActionRequest',
    response: {
      200: 'ManagementOperationTransaction',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Management Operations'],
      summary: 'Reverse management operation',
      description: 'Reverse a management operation',
      operationId: 'reverseManagementOperation',
    },
  })
  .get('/v1/network_programs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getNetworkProgramsQuery,
    response: {
      200: V1Model.getNetworkProgramsResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Network Program'],
      summary: 'List network programs',
      description: 'List network programs.',
      operationId: 'getNetworkPrograms',
    },
  })
  .get('/v1/network_programs/:network_program_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getNetworkProgramParams,
    response: { 200: 'NetworkProgram', 400: 'Error', 401: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Network Program'],
      summary: 'Get network program',
      description: 'Get network program.',
      operationId: 'getNetworkProgram',
    },
  })
  .get('/v1/funding_events', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getFundingEventsQuery,
    response: {
      200: 'FundingEventResponses',
      400: 'Error',
      401: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Funding Events'],
      summary: 'List funding events',
      description: 'Get all funding events for program',
      operationId: 'getFundingEvents',
    },
  })
  .get('/v1/funding_events/:funding_event_token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFundingEventByIdParams,
    response: {
      200: 'FundingEventResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Funding Events'],
      summary: 'Get funding event by ID',
      description: 'Get funding event for program by id',
      operationId: 'getFundingEventById',
    },
  })
  .get('/v1/funding_events/:funding_event_token/details', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFundingEventDetailsByIdParams,
    response: {
      200: 'FundingEventDetailsResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['Funding Events'],
      summary: 'Get funding event details',
      description: 'Get funding event details by id',
      operationId: 'getFundingEventDetailsById',
    },
  })
