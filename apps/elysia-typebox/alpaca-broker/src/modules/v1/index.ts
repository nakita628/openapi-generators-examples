import { Elysia, t } from 'elysia'
import {
  ACHRelationshipSchema,
  APRTierSchema,
  APRTierDetailsSchema,
  AccountSchema,
  AccountCashInterestPatchSchema,
  AccountCashInterestPostSchema,
  AccountCashInterestProgramSchema,
  AccountCashInterestResponseSchema,
  AccountConfigurationsSchema,
  AccountCreationRequestSchema,
  AccountCreationTypeSchema,
  AccountDRIPRequestSchema,
  AccountDRIPResponseSchema,
  AccountDocumentSchema,
  AccountDocumentTypeSchema,
  AccountExtendedSchema,
  AccountFPSLItemSchema,
  AccountFPSLItemPostSchema,
  AccountFPSLPatchSchema,
  AccountFPSLPostSchema,
  AccountFPSLResponseSchema,
  AccountLimitSchema,
  AccountStatusSchema,
  AccountSubTypeSchema,
  AccountTradingLimitSchema,
  AccountTypeSchema,
  AccountUpdateRequestSchema,
  ActivitySchema,
  ActivitySubTypeSchema,
  ActivityTypeSchema,
  AdminConfigurationsSchema,
  AdvancedInstructionsSchema,
  AggregatePositionResponseSchema,
  AgreementSchema,
  AgreementTypeSchema,
  AnnouncementSchema,
  AnnouncementCASubTypeSchema,
  AnnouncementCATypeSchema,
  AssetSchema,
  AssetClassSchema,
  AssetEntryRequirementsSchema,
  AuthorizeOAuthTokenResponseSchema,
  BankSchema,
  BankAdditionalFieldsSchema,
  BatchJournalRequestSchema,
  BatchJournalResponseSchema,
  BatchJournalResponseJNLCSchema,
  BatchJournalResponseJNLSSchema,
  BeneficiarySchema,
  CIPDocumentSchema,
  CIPIdentitySchema,
  CIPInfoSchema,
  CIPKYCSchema,
  CIPPhotoSchema,
  CIPProviderSchema,
  CIPResultSchema,
  CIPStatusSchema,
  CIPWatchlistSchema,
  ClosePositionErrorSchema,
  CommissionTypeSchema,
  ContactSchema,
  CorrespondentLimitSchema,
  CountryInfoSchema,
  CountryInfosSchema,
  CreateACHRelationshipRequestSchema,
  CreateAccountAgreementRequestSchema,
  CreateAgreementRequestSchema,
  CreateBankRequestSchema,
  CreateCryptoTransferRequestSchema,
  CreateIFTransferRequestSchema,
  CreateJITSettlementRequestSchema,
  CreateJournalRequestSchema,
  CreateOrderRequestSchema,
  CreatePartyAgreementRequestSchema,
  CreateSettlementRequestSchema,
  CreateSimulatedIncomingWireRequestSchema,
  CreateTransferRequestSchema,
  CreateWatchlistRequestSchema,
  CryptoTransferSchema,
  CryptoTransferStatusSchema,
  CryptoWalletSchema,
  CurrencySchema,
  CustodialAccountMinorIdentitySchema,
  CustodialAccountTypeSchema,
  DailyCashInterestSchema,
  DailyTradingLimitSchema,
  DisclosureContextAnnotationSchema,
  DisclosuresSchema,
  DoNotExerciseRequestSchema,
  DoNotExerciseResponseSchema,
  EnabledAssetClassSchema,
  EoDCashInterestReportResponseSchema,
  ErrorSchema,
  ExchangeSchema,
  ExerciseRequestSchema,
  ExerciseResponseSchema,
  FPSLAnalyticsLoansResponseSchema,
  FPSLErrorSchema,
  FPSLInterestSchema,
  FPSLLoanSchema,
  FPSLTierSchema,
  FeePaymentMethodSchema,
  IFFeeSchema,
  IFFeeTypeSchema,
  IPOOfferingSchema,
  IPOOfferingListResponseSchema,
  IPOOfferingResponseSchema,
  IdentificationSchema,
  IdentitySchema,
  InstantFundingSchema,
  InstantFundingStatusSchema,
  InterestSchema,
  IssueOAuthTokenResponseSchema,
  JITAssetClassSchema,
  JITLedgerAccountSchema,
  JITReportDownloadURLSchema,
  JNLCSchema,
  JNLSSchema,
  JournalSchema,
  JournalBaseSchema,
  JournalEntryTypeSchema,
  JournalStatusSchema,
  KYCResultTypeSchema,
  KYCResultTypeSetSchema,
  KYCResultsSchema,
  ListAPRTiersResponseSchema,
  ListFPSLLoansResponseSchema,
  MLegOrderLegSchema,
  NextPageTokenSchema,
  NonTradeActivitySchema,
  OAuthTokenRequestSchema,
  OathClientResponseSchema,
  OnfidoSDKOutcomeSchema,
  OptionContractSchema,
  OptionDeliverableSchema,
  OptionsApprovalRequestSchema,
  OptionsApprovalResponseSchema,
  OptionsApprovalStatusSchema,
  OptionsApprovalsListSchema,
  OrderSchema,
  OrderClassSchema,
  OrderClosedResponseSchema,
  OrderGroupRoleSchema,
  OrderLegSchema,
  OrderSideSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  OvercontributedIRAAccountSchema,
  OwnerDocumentSchema,
  OwnerDocumentTypeSchema,
  OwnerDocumentUploadRequestSchema,
  PartyAgreementTypeSchema,
  PartyErrorResponseSchema,
  PerAccountAgreementTypeSchema,
  PortfolioSchema,
  PortfolioHistorySchema,
  PortfolioHistoryErrorSchema,
  PortfolioHistoryTimeframeSchema,
  PortfolioRunSchema,
  PortfolioRunInitiatorSchema,
  PortfolioRunStatusSchema,
  PortfolioRunTypeSchema,
  PortfolioSubscriptionSchema,
  PortfolioWeightAssetEntrySchema,
  PortfolioWeightCashEntrySchema,
  PortfolioWeightRequestSchema,
  PortfolioWeightRequestBaseSchema,
  PortfolioWeightsSchema,
  PositionSchema,
  PositionClosedResponseSchema,
  PositionIntentSchema,
  RebalancingConditionsSchema,
  RebalancingConditionsResponseSchema,
  ReportsResponseSchema,
  RestrictToLiquidationReasonsSchema,
  ReverseBatchJournalRequestSchema,
  SearchVASPsResponseSchema,
  SettlementAccountSchema,
  SettlementResponseSchema,
  SettlementStatusSchema,
  SettlementTransferSchema,
  SettlementsResponseSchema,
  SignedAgreementSchema,
  SignedAgreementTypeSchema,
  SimulatedIncomingWireSchema,
  SkippedOrderSchema,
  StreetAddressSchema,
  TaxIdTypeSchema,
  TimeInForceSchema,
  TokenizationIssuerSchema,
  TokenizationMintCallbackSchema,
  TokenizationMintRequestSchema,
  TokenizationMintResponseSchema,
  TokenizationNetworkSchema,
  TokenizationRedeemRequestSchema,
  TokenizationRedeemResponseSchema,
  TokenizationRequestSchema,
  TokenizationRequestStatusSchema,
  TokenizationRequestTypeSchema,
  TokenizationTransferStatusSchema,
  TradeAccountSchema,
  TradeActivitySchema,
  TradeActivitySideSchema,
  TradeMarkerSchema,
  TransactionSchema,
  TransferSchema,
  TransferDirectionSchema,
  TransferIRASchema,
  TransferIRADetailsSchema,
  TransferIRATaxWithholdingSchema,
  TransferStatusSchema,
  TransferTypeSchema,
  TransmitterInfoSchema,
  TravelRuleErrorResponseSchema,
  TravelRuleFieldOptionSchema,
  TravelRuleInfoSchema,
  TravelRuleManualEntrySchema,
  TravelRuleNextActionSchema,
  TravelRuleRequiredFieldSchema,
  TravelRuleValidationErrorSchema,
  TravelRuleValidationErrorCodeSchema,
  TrustedContactSchema,
  USDAccountTradingLimitSchema,
  USDPositionSchema,
  UnexpectedErrorSchema,
  UpdateOrderRequestSchema,
  UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
  VASPSchema,
  W8benDocumentSchema,
  WalletErrorSchema,
  WatchlistSchema,
  WatchlistWithoutAssetSchema,
  WhitelistedAddressSchema,
  BondStatusSchema,
  CallTypeSchema,
  CouponFrequencySchema,
  CouponTypeSchema,
  DayCountSchema,
  LegacyCalendarDaySchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
  SpOutlookSchema,
  TreasurySubtypeSchema,
  UsCorporateSchema,
  UsCorporatesRespSchema,
  UsTreasuriesRespSchema,
  UsTreasurySchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ACHRelationship: ACHRelationshipSchema,
    APRTier: APRTierSchema,
    APRTierDetails: APRTierDetailsSchema,
    Account: AccountSchema,
    AccountCashInterestPatch: AccountCashInterestPatchSchema,
    AccountCashInterestPost: AccountCashInterestPostSchema,
    AccountCashInterestProgram: AccountCashInterestProgramSchema,
    AccountCashInterestResponse: AccountCashInterestResponseSchema,
    AccountConfigurations: AccountConfigurationsSchema,
    AccountCreationRequest: AccountCreationRequestSchema,
    AccountCreationType: AccountCreationTypeSchema,
    AccountDRIPRequest: AccountDRIPRequestSchema,
    AccountDRIPResponse: AccountDRIPResponseSchema,
    AccountDocument: AccountDocumentSchema,
    AccountDocumentType: AccountDocumentTypeSchema,
    AccountExtended: AccountExtendedSchema,
    AccountFPSLItem: AccountFPSLItemSchema,
    AccountFPSLItemPost: AccountFPSLItemPostSchema,
    AccountFPSLPatch: AccountFPSLPatchSchema,
    AccountFPSLPost: AccountFPSLPostSchema,
    AccountFPSLResponse: AccountFPSLResponseSchema,
    AccountLimit: AccountLimitSchema,
    AccountStatus: AccountStatusSchema,
    AccountSubType: AccountSubTypeSchema,
    AccountTradingLimit: AccountTradingLimitSchema,
    AccountType: AccountTypeSchema,
    AccountUpdateRequest: AccountUpdateRequestSchema,
    Activity: ActivitySchema,
    ActivitySubType: ActivitySubTypeSchema,
    ActivityType: ActivityTypeSchema,
    AdminConfigurations: AdminConfigurationsSchema,
    AdvancedInstructions: AdvancedInstructionsSchema,
    AggregatePositionResponse: AggregatePositionResponseSchema,
    Agreement: AgreementSchema,
    AgreementType: AgreementTypeSchema,
    Announcement: AnnouncementSchema,
    AnnouncementCASubType: AnnouncementCASubTypeSchema,
    AnnouncementCAType: AnnouncementCATypeSchema,
    Asset: AssetSchema,
    AssetClass: AssetClassSchema,
    AssetEntryRequirements: AssetEntryRequirementsSchema,
    AuthorizeOAuthTokenResponse: AuthorizeOAuthTokenResponseSchema,
    Bank: BankSchema,
    BankAdditionalFields: BankAdditionalFieldsSchema,
    BatchJournalRequest: BatchJournalRequestSchema,
    BatchJournalResponse: BatchJournalResponseSchema,
    BatchJournalResponseJNLC: BatchJournalResponseJNLCSchema,
    BatchJournalResponseJNLS: BatchJournalResponseJNLSSchema,
    Beneficiary: BeneficiarySchema,
    CIPDocument: CIPDocumentSchema,
    CIPIdentity: CIPIdentitySchema,
    CIPInfo: CIPInfoSchema,
    CIPKYC: CIPKYCSchema,
    CIPPhoto: CIPPhotoSchema,
    CIPProvider: CIPProviderSchema,
    CIPResult: CIPResultSchema,
    CIPStatus: CIPStatusSchema,
    CIPWatchlist: CIPWatchlistSchema,
    ClosePositionError: ClosePositionErrorSchema,
    CommissionType: CommissionTypeSchema,
    Contact: ContactSchema,
    CorrespondentLimit: CorrespondentLimitSchema,
    CountryInfo: CountryInfoSchema,
    CountryInfos: CountryInfosSchema,
    CreateACHRelationshipRequest: CreateACHRelationshipRequestSchema,
    CreateAccountAgreementRequest: CreateAccountAgreementRequestSchema,
    CreateAgreementRequest: CreateAgreementRequestSchema,
    CreateBankRequest: CreateBankRequestSchema,
    CreateCryptoTransferRequest: CreateCryptoTransferRequestSchema,
    CreateIFTransferRequest: CreateIFTransferRequestSchema,
    CreateJITSettlementRequest: CreateJITSettlementRequestSchema,
    CreateJournalRequest: CreateJournalRequestSchema,
    CreateOrderRequest: CreateOrderRequestSchema,
    CreatePartyAgreementRequest: CreatePartyAgreementRequestSchema,
    CreateSettlementRequest: CreateSettlementRequestSchema,
    CreateSimulatedIncomingWireRequest: CreateSimulatedIncomingWireRequestSchema,
    CreateTransferRequest: CreateTransferRequestSchema,
    CreateWatchlistRequest: CreateWatchlistRequestSchema,
    CryptoTransfer: CryptoTransferSchema,
    CryptoTransferStatus: CryptoTransferStatusSchema,
    CryptoWallet: CryptoWalletSchema,
    Currency: CurrencySchema,
    CustodialAccountMinorIdentity: CustodialAccountMinorIdentitySchema,
    CustodialAccountType: CustodialAccountTypeSchema,
    DailyCashInterest: DailyCashInterestSchema,
    DailyTradingLimit: DailyTradingLimitSchema,
    DisclosureContextAnnotation: DisclosureContextAnnotationSchema,
    Disclosures: DisclosuresSchema,
    DoNotExerciseRequest: DoNotExerciseRequestSchema,
    DoNotExerciseResponse: DoNotExerciseResponseSchema,
    EnabledAssetClass: EnabledAssetClassSchema,
    EoDCashInterestReportResponse: EoDCashInterestReportResponseSchema,
    Error: ErrorSchema,
    Exchange: ExchangeSchema,
    ExerciseRequest: ExerciseRequestSchema,
    ExerciseResponse: ExerciseResponseSchema,
    FPSLAnalyticsLoansResponse: FPSLAnalyticsLoansResponseSchema,
    FPSLError: FPSLErrorSchema,
    FPSLInterest: FPSLInterestSchema,
    FPSLLoan: FPSLLoanSchema,
    FPSLTier: FPSLTierSchema,
    FeePaymentMethod: FeePaymentMethodSchema,
    IFFee: IFFeeSchema,
    IFFeeType: IFFeeTypeSchema,
    IPOOffering: IPOOfferingSchema,
    IPOOfferingListResponse: IPOOfferingListResponseSchema,
    IPOOfferingResponse: IPOOfferingResponseSchema,
    Identification: IdentificationSchema,
    Identity: IdentitySchema,
    InstantFunding: InstantFundingSchema,
    InstantFundingStatus: InstantFundingStatusSchema,
    Interest: InterestSchema,
    IssueOAuthTokenResponse: IssueOAuthTokenResponseSchema,
    JITAssetClass: JITAssetClassSchema,
    JITLedgerAccount: JITLedgerAccountSchema,
    JITReportDownloadURL: JITReportDownloadURLSchema,
    JNLC: JNLCSchema,
    JNLS: JNLSSchema,
    Journal: JournalSchema,
    JournalBase: JournalBaseSchema,
    JournalEntryType: JournalEntryTypeSchema,
    JournalStatus: JournalStatusSchema,
    KYCResultType: KYCResultTypeSchema,
    KYCResultTypeSet: KYCResultTypeSetSchema,
    KYCResults: KYCResultsSchema,
    ListAPRTiersResponse: ListAPRTiersResponseSchema,
    ListFPSLLoansResponse: ListFPSLLoansResponseSchema,
    MLegOrderLeg: MLegOrderLegSchema,
    NextPageToken: NextPageTokenSchema,
    NonTradeActivity: NonTradeActivitySchema,
    OAuthTokenRequest: OAuthTokenRequestSchema,
    OathClientResponse: OathClientResponseSchema,
    OnfidoSDKOutcome: OnfidoSDKOutcomeSchema,
    OptionContract: OptionContractSchema,
    OptionDeliverable: OptionDeliverableSchema,
    OptionsApprovalRequest: OptionsApprovalRequestSchema,
    OptionsApprovalResponse: OptionsApprovalResponseSchema,
    OptionsApprovalStatus: OptionsApprovalStatusSchema,
    OptionsApprovalsList: OptionsApprovalsListSchema,
    Order: OrderSchema,
    OrderClass: OrderClassSchema,
    OrderClosedResponse: OrderClosedResponseSchema,
    OrderGroupRole: OrderGroupRoleSchema,
    OrderLeg: OrderLegSchema,
    OrderSide: OrderSideSchema,
    OrderStatus: OrderStatusSchema,
    OrderType: OrderTypeSchema,
    OvercontributedIRAAccount: OvercontributedIRAAccountSchema,
    OwnerDocument: OwnerDocumentSchema,
    OwnerDocumentType: OwnerDocumentTypeSchema,
    OwnerDocumentUploadRequest: OwnerDocumentUploadRequestSchema,
    PartyAgreementType: PartyAgreementTypeSchema,
    PartyErrorResponse: PartyErrorResponseSchema,
    PerAccountAgreementType: PerAccountAgreementTypeSchema,
    Portfolio: PortfolioSchema,
    PortfolioHistory: PortfolioHistorySchema,
    PortfolioHistoryError: PortfolioHistoryErrorSchema,
    PortfolioHistoryTimeframe: PortfolioHistoryTimeframeSchema,
    PortfolioRun: PortfolioRunSchema,
    PortfolioRunInitiator: PortfolioRunInitiatorSchema,
    PortfolioRunStatus: PortfolioRunStatusSchema,
    PortfolioRunType: PortfolioRunTypeSchema,
    PortfolioSubscription: PortfolioSubscriptionSchema,
    PortfolioWeightAssetEntry: PortfolioWeightAssetEntrySchema,
    PortfolioWeightCashEntry: PortfolioWeightCashEntrySchema,
    PortfolioWeightRequest: PortfolioWeightRequestSchema,
    PortfolioWeightRequestBase: PortfolioWeightRequestBaseSchema,
    PortfolioWeights: PortfolioWeightsSchema,
    Position: PositionSchema,
    PositionClosedResponse: PositionClosedResponseSchema,
    PositionIntent: PositionIntentSchema,
    RebalancingConditions: RebalancingConditionsSchema,
    RebalancingConditionsResponse: RebalancingConditionsResponseSchema,
    ReportsResponse: ReportsResponseSchema,
    RestrictToLiquidationReasons: RestrictToLiquidationReasonsSchema,
    ReverseBatchJournalRequest: ReverseBatchJournalRequestSchema,
    SearchVASPsResponse: SearchVASPsResponseSchema,
    SettlementAccount: SettlementAccountSchema,
    SettlementResponse: SettlementResponseSchema,
    SettlementStatus: SettlementStatusSchema,
    SettlementTransfer: SettlementTransferSchema,
    SettlementsResponse: SettlementsResponseSchema,
    SignedAgreement: SignedAgreementSchema,
    SignedAgreementType: SignedAgreementTypeSchema,
    SimulatedIncomingWire: SimulatedIncomingWireSchema,
    SkippedOrder: SkippedOrderSchema,
    StreetAddress: StreetAddressSchema,
    TaxIdType: TaxIdTypeSchema,
    TimeInForce: TimeInForceSchema,
    TokenizationIssuer: TokenizationIssuerSchema,
    TokenizationMintCallback: TokenizationMintCallbackSchema,
    TokenizationMintRequest: TokenizationMintRequestSchema,
    TokenizationMintResponse: TokenizationMintResponseSchema,
    TokenizationNetwork: TokenizationNetworkSchema,
    TokenizationRedeemRequest: TokenizationRedeemRequestSchema,
    TokenizationRedeemResponse: TokenizationRedeemResponseSchema,
    TokenizationRequest: TokenizationRequestSchema,
    TokenizationRequestStatus: TokenizationRequestStatusSchema,
    TokenizationRequestType: TokenizationRequestTypeSchema,
    TokenizationTransferStatus: TokenizationTransferStatusSchema,
    TradeAccount: TradeAccountSchema,
    TradeActivity: TradeActivitySchema,
    TradeActivitySide: TradeActivitySideSchema,
    TradeMarker: TradeMarkerSchema,
    Transaction: TransactionSchema,
    Transfer: TransferSchema,
    TransferDirection: TransferDirectionSchema,
    TransferIRA: TransferIRASchema,
    TransferIRADetails: TransferIRADetailsSchema,
    TransferIRATaxWithholding: TransferIRATaxWithholdingSchema,
    TransferStatus: TransferStatusSchema,
    TransferType: TransferTypeSchema,
    TransmitterInfo: TransmitterInfoSchema,
    TravelRuleErrorResponse: TravelRuleErrorResponseSchema,
    TravelRuleFieldOption: TravelRuleFieldOptionSchema,
    TravelRuleInfo: TravelRuleInfoSchema,
    TravelRuleManualEntry: TravelRuleManualEntrySchema,
    TravelRuleNextAction: TravelRuleNextActionSchema,
    TravelRuleRequiredField: TravelRuleRequiredFieldSchema,
    TravelRuleValidationError: TravelRuleValidationErrorSchema,
    TravelRuleValidationErrorCode: TravelRuleValidationErrorCodeSchema,
    TrustedContact: TrustedContactSchema,
    USDAccountTradingLimit: USDAccountTradingLimitSchema,
    USDPosition: USDPositionSchema,
    UnexpectedError: UnexpectedErrorSchema,
    UpdateOrderRequest: UpdateOrderRequestSchema,
    UpdateWhitelistedAddressTravelRuleInfoRequest:
      UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
    VASP: VASPSchema,
    W8benDocument: W8benDocumentSchema,
    WalletError: WalletErrorSchema,
    Watchlist: WatchlistSchema,
    WatchlistWithoutAsset: WatchlistWithoutAssetSchema,
    WhitelistedAddress: WhitelistedAddressSchema,
    BondStatus: BondStatusSchema,
    CallType: CallTypeSchema,
    CouponFrequency: CouponFrequencySchema,
    CouponType: CouponTypeSchema,
    DayCount: DayCountSchema,
    LegacyCalendarDay: LegacyCalendarDaySchema,
    LegacyClock: LegacyClockSchema,
    LegacyPublicCalendarResp: LegacyPublicCalendarRespSchema,
    SpOutlook: SpOutlookSchema,
    TreasurySubtype: TreasurySubtypeSchema,
    UsCorporate: UsCorporateSchema,
    UsCorporatesResp: UsCorporatesRespSchema,
    UsTreasuriesResp: UsTreasuriesRespSchema,
    UsTreasury: UsTreasurySchema,
  })
  .get('/v1/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAllAccountsQuery,
    response: { 200: V1Model.getAllAccountsResponse200 },
    detail: {
      tags: ['Accounts'],
      summary: 'Get All Accounts',
      description:
        'Retrieves the first 1000 accounts that match the query parameters.\nSorting is based on creation time.\nThe created_after/created_before query parameters can be used to paginate the results.\nTo further limit the size of the response, the entities query parameter can be used to specify which properties are included in the response.\n',
      operationId: 'getAllAccounts',
    },
  })
  .post('/v1/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCreationRequest',
    response: { 200: 'Account', 400: 'Error', 409: t.Void(), 422: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Create an Account',
      description:
        'Create an account for a new or existing account holder. Required fields, eligibility, and initial status depend on the account type, enabled assets, and your correspondent configuration. Account status changes are available through the Account Status Events stream.\n\nTo create an account for an existing holder, provide `primary_account_holder_id` instead of inline holder information. Among the documented account types, existing holders are supported for trading and IRA accounts. Donor-advised accounts instead reference an existing legal entity with `entity_id`.\n',
      operationId: 'createAccount',
    },
  })
  .get('/v1/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountParams,
    response: { 200: 'AccountExtended' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get An Account by ID',
      description:
        "You can query a specific account that you submitted to Alpaca by passing into the query the account_id associated with the account you're retrieving.\n",
      operationId: 'getAccount',
    },
  })
  .patch('/v1/accounts/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchAccountParams,
    body: 'AccountUpdateRequest',
    response: {
      200: 'AccountExtended',
      400: V1Model.patchAccountResponse400,
      403: 'Error',
      422: V1Model.patchAccountResponse422,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Update an Account',
      description:
        'This operation updates account information.\n\nIf all parameters are valid and updates have been made, it returns with status code 200. The response is the account model.',
      operationId: 'patchAccount',
    },
  })
  .get('/v1/accounts/:account_id/ach_relationships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountACHRelationshipsParams,
    query: V1Model.getAccountACHRelationshipsQuery,
    response: { 200: V1Model.getAccountACHRelationshipsResponse200 },
    detail: {
      tags: ['Funding'],
      summary: 'Retrieve ACH Relationships for an account',
      description: 'Returns a list of ACH Relationships for an account',
      operationId: 'getAccountACHRelationships',
    },
  })
  .post('/v1/accounts/:account_id/ach_relationships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createACHRelationshipForAccountParams,
    body: 'CreateACHRelationshipRequest',
    response: { 200: 'ACHRelationship', 400: 'Error', 401: 'Error', 409: 'Error' },
    detail: {
      tags: ['Funding'],
      summary: 'Create an ACH Relationship',
      description:
        'Create a new ACHRelationship for an account\n\nIf successful, will return 200 code with a newly created ACH Relationship entity.',
      operationId: 'createACHRelationshipForAccount',
    },
  })
  .delete('/v1/accounts/:account_id/ach_relationships/:ach_relationship_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteACHRelationshipFromAccountParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Funding'],
      summary: 'Delete an existing ACH relationship',
      description: 'Delete an existing ACH relationship for an account',
      operationId: 'deleteACHRelationshipFromAccount',
    },
  })
  .post('/v1/accounts/:account_id/actions/close', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AccountsAccountIdActionsCloseParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Close an Account',
      description:
        'This operation closes an active account. The underlying records and information of the account are not deleted by this operation.\n\n**Before closing an account, you are responsible for closing all the positions and withdrawing all the money associated with that account. Learn more in the Positions Documentation.**',
      operationId: 'post-v1-accounts-account_id-actions-close',
    },
  })
  .get('/v1/accounts/:account_id/cip', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AccountsAccountIdCipParams,
    response: { 200: 'CIPInfo' },
    detail: {
      tags: ['KYC'],
      summary: 'Retrieve CIP information',
      description: "You can retrieve the CIP information you've submitted for a given account.",
      operationId: 'get-v1-accounts-account_id-cip',
    },
  })
  .post('/v1/accounts/:account_id/cip', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AccountsAccountIdCipParams,
    body: 'CIPInfo',
    response: { 200: t.Void() },
    detail: {
      tags: ['KYC'],
      summary: 'Upload CIP information',
      description:
        'The customer identification program (CIP) API allows you to submit the CIP results received from your KYC provider.\n\nThe minimum requirements to open an individual financial account are delimited and you must verify the true identity of the account holder at account opening:\n\nName\nDate of birth\nAddress\nIdentification number (for a U.S. citizen, a taxpayer identification number)',
      operationId: 'post-v1-accounts-account_id-cip',
    },
  })
  .get('/v1/accounts/:account_id/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDocsForAccountParams,
    query: V1Model.getDocsForAccountQuery,
    response: {
      200: V1Model.getDocsForAccountResponse200,
      404: V1Model.getDocsForAccountResponse404,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Retrieve a List of Account Documents',
      description:
        "This endpoint allows you to query all the account document based on an account ID. You can filter by date, or type of document.\n\nThese account documents are tax statements, trade confirmations, etc, generated by the Alpaca system. They are distinct from the owner documents you upload and later access via the account object's documents property.",
      operationId: 'getDocsForAccount',
    },
  })
  .get('/v1/accounts/:account_id/documents/:document_id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.downloadDocFromAccountParams,
    response: { 301: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Download an Account Document',
      description:
        "This endpoint downloads an account document based on the document ID. The document will be in PDF format.\n\nThe operation returns a pre-signed downloadable link as a redirect with HTTP status code 301 if one is found.\n\nYou can retrieve a JSON version of a monthly statement by passing in the header accept: application/json header.\n\nThese account documents are tax statements, trade confirmations, etc, generated by the Alpaca system. They are distinct from the owner documents you upload and later access via the account object's documents property.\n",
      operationId: 'downloadDocFromAccount',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/v1/accounts/:account_id/documents/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.uploadDocToAccountParams,
    body: V1Model.uploadDocToAccountBody,
    response: {
      204: t.Void(),
      400: V1Model.uploadDocToAccountResponse400,
      404: V1Model.uploadDocToAccountResponse404,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Upload Owner Documents for an Existing Account',
      description:
        'Upload documents for the primary account owner of an account.\n\nDocuments are binary objects whose contents are encoded in base64. Each encoded content size is limited to 10MB if you use Alpaca for KYCaaS. If you perform your own KYC there are no document size limitations.\n\nAs a convenience, documents of type w8ben may be uploaded as a JSON object using the content_data request property. The Alpaca system will then generate a formatted W-8 BEN document for subsequent downloads.\n\nNote that these owner documents are distinct from the account documents generated by Alpaca, such as tax statements and trade confirmations.',
      operationId: 'uploadDocToAccount',
    },
  })
  .get('/v1/accounts/:account_id/documents/w8ben/:document_id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadParams,
    response: { 301: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Documents'],
      summary: 'Download the W8BEN document for the primary owner of an account',
      description:
        'This endpoint allows you to download a W-8 BEN document for the primary owner of an account based on the document_id passed as a path parameter. The returned document is in PDF format.\n\nFor certain individuals, a W-8 BEN form should be submitted at onboarding. If the individual is not a registered U.S. taxpayer (not subject to a W-9), the W-8 BEN form may need to be submitted. The IRS explains which individuals this applies to and provides instructions on completing the form. Every three years, in addition to the calendar year it was signed, a new W-8 BEN form must be submitted.\n\nThe form can be submitted in JSON, JSONC, PNG, JPEG or PDF. If submitting it in JSON, please see the W-8 BEN completed with the corresponding field names for the API here.\n\nNote: The dates collected on the form are in a slightly different format than how they need to be submitted via Accounts API. It is requested by the user on the form in MM-DD-YYYY, but should be submitted as YYYY-MM-DD.',
      operationId: 'get-v1-accounts-account_id-documents-w8ben-document_id-download',
    },
  })
  .patch('/v1/accounts/:account_id/onfido/sdk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchV1AccountsAccountIdOnfidoSdkParams,
    body: V1Model.patchV1AccountsAccountIdOnfidoSdkBody,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['KYC'],
      summary: 'Update the Onfido SDK Outcome',
      description:
        'This request allows you to send Alpaca the result of the Onfido SDK flow in your app. A notification of a successful outcome is required for Alpaca to continue the KYC process.',
      operationId: 'patch-v1-accounts-account_id-onfido-sdk',
    },
  })
  .get('/v1/accounts/:account_id/onfido/sdk/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AccountsAccountIdOnfidoSdkTokensParams,
    query: V1Model.getV1AccountsAccountIdOnfidoSdkTokensQuery,
    response: { 200: V1Model.getV1AccountsAccountIdOnfidoSdkTokensResponse200, 422: t.Void() },
    detail: {
      tags: ['KYC'],
      summary: 'Retrieve an Onfido SDK Token',
      description:
        'Get an SDK token to activate the Onfido SDK flow within your app. You will have to keep track of the SDK token so you can pass it back when you upload the SDK outcome. We recommend storing the token in memory rather than persistent storage to reduce any unnecessary overhead in your app.',
      operationId: 'get-v1-accounts-account_id-onfido-sdk-tokens',
    },
  })
  .post('/v1/accounts/:account_id/options/approval', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.requestOptionsForAccountParams,
    body: 'OptionsApprovalRequest',
    response: { 200: 'OptionsApprovalResponse', 400: 'Error', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Request options trading for an account (BETA)',
      description:
        "This endpoint requests options trading for an account.\nFollowing submission, an assigned administrator will review the request.\nUpon approval, the account's options_approved_level parameter will be modified, granting the account the ability to participate in options trading.\nNote: This endpoint is only available for partners who have been enabled for Options BETA.",
      operationId: 'requestOptionsForAccount',
    },
  })
  .get('/v1/accounts/:account_id/recipient_banks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRecipientBanksParams,
    query: V1Model.getRecipientBanksQuery,
    response: { 200: V1Model.getRecipientBanksResponse200, 400: t.Void() },
    detail: {
      tags: ['Funding', 'Accounts'],
      summary: 'Retrieve Bank Relationships for an Account',
      description: 'Retrieves Bank Relationships for an account',
      operationId: 'getRecipientBanks',
    },
  })
  .post('/v1/accounts/:account_id/recipient_banks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createRecipientBankParams,
    body: 'CreateBankRequest',
    response: { 200: 'Bank', 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Funding', 'Accounts'],
      summary: 'Create a Bank Relationship for an Account',
      description: 'If successful, retrieves Bank Relationships for an account',
      operationId: 'createRecipientBank',
    },
  })
  .delete('/v1/accounts/:account_id/recipient_banks/:bank_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteRecipientBankParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Funding'],
      summary: 'Delete a Bank Relationship for an Account',
      description: 'If successful, deletes Bank Relationship for an account',
      operationId: 'deleteRecipientBank',
    },
  })
  .post('/v1/accounts/:account_id/tokenization/callback/mint', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postTokenizationCallbackMintParams,
    body: 'TokenizationMintCallback',
    response: {
      200: 'TokenizationRequest',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Confirm Tokenized Asset Minted',
      description:
        'This endpoint is used by the issuer to confirm the minting of tokenized assets previously requested by the Authorized Participant.',
      operationId: 'postTokenizationCallbackMint',
    },
  })
  .post(
    '/v1/accounts/:account_id/tokenization/callback/redeem',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.postTokenizationRedeemParams,
      headers: V1Model.postTokenizationRedeemHeaders,
      body: 'TokenizationRedeemRequest',
      response: {
        200: 'TokenizationRedeemResponse',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        422: 'Error',
      },
      detail: {
        tags: ['Tokenization'],
        summary: 'Redeem a Tokenized Asset',
        description:
          "This endpoint is used by the tokenized asset issuer to confirm the redemption of tokens previously held in the Authorized Participant's wallet. When the issuer invokes this endpoint, Alpaca will  initiate a journal of the underlying asset into the Authorized Participant's account.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one redeem request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nredemption. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).",
        operationId: 'postTokenizationRedeem',
      },
    },
  )
  .post('/v1/accounts/:account_id/tokenization/mint', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postTokenizationMintBrokerParams,
    headers: V1Model.postTokenizationMintBrokerHeaders,
    body: 'TokenizationMintRequest',
    response: {
      200: 'TokenizationMintResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Mint a Tokenized Asset',
      description:
        "This endpoint is used by an Authorized Participant to request the minting of a tokenized asset. Alpaca will initiate a journal of the underlying asset from the Authorized Participant's account to the issuer's account.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one mint request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nmint. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).",
      operationId: 'postTokenizationMintBroker',
    },
  })
  .get('/v1/accounts/:account_id/tokenization/requests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTokenizationRequestsBrokerParams,
    query: V1Model.getTokenizationRequestsBrokerQuery,
    response: {
      200: V1Model.getTokenizationRequestsBrokerResponse200,
      401: 'Error',
      403: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'List Tokenization Requests',
      description:
        'Retrieve tokenization requests for the account. This endpoint may be used by the tokenized asset issuer or by an Authorized Participant (AP). The list can contain both mint and redeem requests.',
      operationId: 'getTokenizationRequestsBroker',
    },
  })
  .get(
    '/v1/accounts/:account_id/tokenization/requests/:tokenization_request_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getTokenizationRequestByIDBrokerParams,
      response: {
        200: 'TokenizationRequest',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        422: 'Error',
      },
      detail: {
        tags: ['Tokenization'],
        summary: 'Get Tokenization Request by ID',
        description:
          'Retrieve a single tokenization request by its `tokenization_request_id`. This endpoint may be used by the tokenized asset issuer or by an Authorized Participant (AP), and returns either a mint or a redeem request.',
        operationId: 'getTokenizationRequestByIDBroker',
      },
    },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_client_request_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getTokenizationRequestByClientRequestIDBrokerParams,
      query: V1Model.getTokenizationRequestByClientRequestIDBrokerQuery,
      response: {
        200: 'TokenizationRequest',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        422: 'Error',
      },
      detail: {
        tags: ['Tokenization'],
        summary: 'Get Tokenization Request by `client_request_id`',
        description:
          "Retrieve a single tokenization request by the Authorized Participant's `client_request_id`, the AP-supplied label originally passed on the mint request. Available to Authorized Participants and to issuers that are affiliated with the AP. Returns the matching mint request. If the AP has reused a `client_request_id` across multiple requests, the most recently created request is returned.",
        operationId: 'getTokenizationRequestByClientRequestIDBroker',
      },
    },
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_issuer_request_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getTokenizationRequestByIssuerRequestIDBrokerParams,
      query: V1Model.getTokenizationRequestByIssuerRequestIDBrokerQuery,
      response: {
        200: 'TokenizationRequest',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        422: 'Error',
      },
      detail: {
        tags: ['Tokenization'],
        summary: 'Get Tokenization Request by `issuer_request_id`',
        description:
          'Retrieve a single tokenization request by the `issuer_request_id`. Returns either a mint or a redeem request. Can be called by issuers only.',
        operationId: 'getTokenizationRequestByIssuerRequestIDBroker',
      },
    },
  )
  .get('/v1/accounts/:account_id/transfers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransfersForAccountParams,
    query: V1Model.getTransfersForAccountQuery,
    response: { 200: V1Model.getTransfersForAccountResponse200 },
    detail: {
      tags: ['Funding'],
      summary: 'Retrieve List of Transfers for an Account.',
      description:
        'You can query a list of transfers for an account.\n\n\nYou can filter requested transfers by values such as direction and status.\n\nReturns a list of transfer entities ordered by created_at\n',
      operationId: 'getTransfersForAccount',
    },
  })
  .post('/v1/accounts/:account_id/transfers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createTransferForAccountParams,
    headers: V1Model.createTransferForAccountHeaders,
    body: 'CreateTransferRequest',
    response: { 200: 'Transfer', 400: 'Error', 403: 'Error', 422: 'Error' },
    detail: {
      tags: ['Funding', 'Accounts'],
      summary: 'Request a New Transfer',
      description:
        'Create a new transfer to deposit money into or withdraw money from an account.\n\nTwo `transfer_type` values are accepted, and both are available in sandbox and production:\n\n- **`ach`** — supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions. A `relationship_id` from a previously created [ACH Relationship](https://docs.alpaca.markets/reference/createachrelationshipforaccount) is required.\n- **`wire`** — supports the `OUTGOING` (withdrawal) direction only. Incoming wires cannot be initiated through this endpoint; they are pushed in by the sending bank and recorded automatically. A `bank_id` from a previously created [Bank Relationship](https://docs.alpaca.markets/reference/createrecipientbank) is required, and the bank must be in `APPROVED` status before the transfer will progress past `QUEUED`.\n\nIn the sandbox environment, ACH deposits and withdrawals settle instantly against virtual funds. Outgoing wire withdrawals are accepted and simulated end-to-end — no funds are transmitted to a bank, but the transfer progresses to `COMPLETE` and the account is debited against virtual funds. Sandbox wire withdrawals are asynchronous (not instant) and auto-complete on weekdays only; transfers submitted on a weekend will not progress until Monday. To fund an account with an incoming wire in sandbox, use [Simulate an Incoming Wire Transfer](https://docs.alpaca.markets/reference/createincomingwire) (`POST /v1/testing/incoming_wires`). For more on funding accounts in sandbox, see [this tutorial](https://alpaca.markets/learn/fund-broker-api/).\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests for the same account with the same key and an identical\nrequest create only one transfer. A subsequent request returns `200` with the\npreviously created transfer, showing its current `status`, and the\n`Idempotency-Replayed: true` response header (no duplicate is created). If the same\nkey is used for the same account with a different request, the API returns\n`422 Unprocessable Entity`.\n\n- **Key**: at most 36 characters; an empty key, a longer one or one that is not\n  valid UTF-8 returns `400 Bad Request`. Send the bare value, without quotes: the\n  key is compared exactly as sent and is case-sensitive.\n- **Identical request**: requests are compared on `transfer_type`, `direction`,\n  `amount`, `relationship_id` / `bank_id`, `fee_payment_method`,\n  `additional_information` and `ira`. Fields are compared as sent: an\n  omitted field does not match the same field sent with its default value (for\n  example `fee_payment_method` or `ira.tax_year`). `amount` and the withholding\n  percentages are compared by value, so `100` matches `100.00`.\n- **Scope**: keys are scoped to the account in the path. The same key used for another\n  account is independent and creates a separate transfer.\n- **Concurrent requests**: two requests for the same account with the same key never\n  create two transfers. If they run at the same time, one creates the transfer and the\n  other returns it, or returns `422` if its request differs. Rarely, it can fail a\n  check while the first is still in progress; retry it with the same key.\n- **Failed requests**: a key is stored only when a transfer is created. If a request\n  fails (for example with a `4xx` or `5xx` response) and no transfer was created, a\n  retry with the same key, including one with a corrected request, is processed as a\n  new request.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\ntransfers. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate transfers. Use a unique client-generated UUIDv7 or UUIDv4\nvalue for each transfer.',
      operationId: 'createTransferForAccount',
    },
  })
  .delete('/v1/accounts/:account_id/transfers/:transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTransferParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Funding'],
      summary: 'Request to Close a Transfer',
      description: 'Request to close a transfer',
      operationId: 'deleteTransfer',
    },
  })
  .get('/v1/accounts/:account_id/wallets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listCryptoFundingWalletsParams,
    query: V1Model.listCryptoFundingWalletsQuery,
    response: { 200: 'CryptoWallet', default: 'Error' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Retrieve Crypto Funding Wallets',
      description:
        'Lists wallets for the account given in the path parameter. If an asset is specified and no wallet for the account and asset pair exists one will be created. If no asset is specified only existing wallets will be listed for the account. An account may have at most one wallet per asset.',
      operationId: 'listCryptoFundingWallets',
    },
  })
  .get('/v1/accounts/:account_id/wallets/transfers', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listCryptoFundingTransfersParams,
    response: { 200: 'CryptoTransfer', default: 'Error' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Retrieve Crypto Funding Transfers',
      description:
        'Returns an array of all transfers associated with the given account across all wallets.',
      operationId: 'listCryptoFundingTransfers',
    },
  })
  .post('/v1/accounts/:account_id/wallets/transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createCryptoTransferForAccountParams,
    body: 'CreateCryptoTransferRequest',
    response: { 200: 'CryptoTransfer', 400: 'TravelRuleErrorResponse' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Request a New Withdrawal',
      description:
        'Creates a withdrawal request. Note that outgoing withdrawals must be sent to a whitelisted address and you must whitelist addresses at least 24 hours in advance. If you attempt to withdraw funds to a non-whitelisted address then the transfer will be rejected.',
      operationId: 'createCryptoTransferForAccount',
    },
  })
  .get('/v1/accounts/:account_id/wallets/transfers/:transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCryptoFundingTransferParams,
    response: { 200: 'CryptoTransfer' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Retrieve a Crypto Funding Transfer',
      description: 'Returns a specific wallet transfer by passing into the query the transfer_id.',
      operationId: 'getCryptoFundingTransfer',
    },
  })
  .get('/v1/accounts/:account_id/wallets/whitelists', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listWhitelistedAddressParams,
    response: { 200: 'WhitelistedAddress', default: 'Error' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'An array of whitelisted addresses',
      description:
        'Returns the list of whitelisted withdrawal addresses for the specified account.',
      operationId: 'listWhitelistedAddress',
    },
  })
  .post('/v1/accounts/:account_id/wallets/whitelists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createWhitelistedAddressParams,
    body: V1Model.createWhitelistedAddressBody,
    response: { 200: 'WhitelistedAddress', 400: 'TravelRuleErrorResponse' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Request a new whitelisted address',
      description:
        'Submits a new whitelisted withdrawal address for the specified account. The chain is derived from the supplied asset symbol and address, and the same address cannot be whitelisted twice on the same chain.\n\nWhere travel rule reporting applies to the account, supply travel rule information for the destination wallet. Use the `Search VASPs` endpoint to find the VASP DID for the destination exchange. For a self-hosted wallet, set `beneficiary_is_self_hosted` to true. If the exchange is not in the directory, provide its information in `beneficiary_manual_entry`.\n\nNote that whitelisted addresses must wait at least 24 hours before they can be used as a withdrawal destination.',
      operationId: 'createWhitelistedAddress',
    },
  })
  .delete(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteWhitelistedAddressParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Crypto Funding'],
        summary: 'Delete a whitelisted address',
        description:
          'Deletes a whitelisted withdrawal address from the specified account by ID. Subsequent withdrawals targeting the deleted address will be rejected.',
        operationId: 'deleteWhitelistedAddress',
      },
    },
  )
  .patch(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateWhitelistedAddressTravelRuleInfoParams,
      body: 'UpdateWhitelistedAddressTravelRuleInfoRequest',
      response: { 200: t.Void(), 400: 'TravelRuleErrorResponse' },
      detail: {
        tags: ['Crypto Funding'],
        summary: 'Update travel rule information for a whitelisted wallet',
        description:
          "You are required to supply travel rule information for the crypto wallets you're withdrawing to.\n\nIt is preferred that you use the `Search VASPs` endpoint to find the VASP DID for the exchange you are withdrawing to,\notherwise, if it's a self-hosted wallet, please set `beneficiary_is_self_hosted` to true.\n\nIf the exchange cannot be found in our directory, please supply the information manually using the `beneficiary_manual_entry` object.",
        operationId: 'updateWhitelistedAddressTravelRuleInfo',
      },
    },
  )
  .get('/v1/accounts/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAccountActivitiesQuery,
    response: { 200: V1Model.getAccountActivitiesResponse200 },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve Account Activities',
      description:
        'Returns a list of activities\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the last item on your current page of results.\n   For example, if the ID of the last activity in your first response is `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you would pass that value as `page_token` to retrieve the next page of results.\n\n* If specified with a `direction` of `desc`, for example, the results will end before the activity with the specified ID.\n* If specified with a `direction` of `asc`, results will begin with the activity immediately after the one specified.\n* `page_size` is the maximum number of entries to return in the response.\n* If `date` is not specified, the default and maximum value is 100.\n* If `date` is specified, the default behavior is to return all results, and there is no maximum page size.',
      operationId: 'getAccountActivities',
    },
  })
  .get('/v1/accounts/activities/:activity_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountActivitiesByTypeParams,
    query: V1Model.getAccountActivitiesByTypeQuery,
    response: { 200: V1Model.getAccountActivitiesByTypeResponse200 },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve Account Activities of Specific Type',
      description:
        "Retrieves an array of Activity by type.\n\nIf {activity_type} is provided as part of the URL, category cannot be provided as query parameter. They are mutually exclusive.\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the end of your current page of results.\n  for example if in your first response the id of the last Activity item returned in the array was `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you'd pass that value as `page_token` to get the next page of results\n\n* If specified with a `direction` of `desc`, for example, the results will end before the activity with the specified ID.\n* If specified with a `direction` of `asc`, results will begin with the activity immediately after the one specified.\n* `page_size` is the maximum number of entries to return in the response.\n* If `date` is not specified, the default and maximum value is 100.\n* If `date` is specified, the default behavior is to return all results, and there is no maximum page size.",
      operationId: 'getAccountActivitiesByType',
    },
  })
  .get('/v1/accounts/ira_excess_contributions', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.listIRAExcessContributionsResponse200, default: 'Error' },
    detail: {
      tags: ['IRA'],
      summary: 'Retrieve Excess Contributions',
      description: 'Returns all overcontributed IRA accounts',
      operationId: 'listIRAExcessContributions',
    },
  })
  .get('/v1/accounts/options/approvals', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.requestListOptionsApprovalsQuery,
    response: { 200: 'OptionsApprovalsList', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve options level approval requests (BETA)',
      description:
        'This endpoint retrieves options trading level approval requests. Query parameters can be specified to filter the results. If multiple query parameters are specified, the results will be filtered to include only those that match all of the specified parameters. Each query parameter can only be specified once.',
      operationId: 'requestListOptionsApprovals',
    },
  })
  .get('/v1/accounts/positions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1AccountsPositionsQuery,
    response: { 200: V1Model.getV1AccountsPositionsResponse200 },
    detail: {
      tags: ['Trading'],
      summary: 'Bulk Fetch All Accounts Positions',
      description:
        "Retrieves a list of the account's open positions.\nThis endpoint is deprecated and will be removed in the future. Please use the [GET /v1/reporting/eod/positions endpoint](https://docs.alpaca.markets/reference/get-v1-reporting-eod-positions) instead.\n",
      operationId: 'get-v1-accounts-positions',
    },
  })
  .post('/v1/agreements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAgreementRequest',
    response: { 201: 'SignedAgreement', 400: 'PartyErrorResponse', 403: 'PartyErrorResponse' },
    detail: {
      tags: ['Agreements'],
      summary: 'Create a Signed Agreement',
      description:
        'Create a signed agreement for a party.\n\nUse this endpoint to record party-level agreements after party creation (for example\n`certifications_and_resolutions_statement` when it was not included on `POST /v1/parties`),\nor to record per-account agreements that require an `account_id`.\nParty-level agreements cannot be added via `PATCH /v1/parties/{id}` — use this endpoint instead.\n\nSee [Business Trading Accounts — Party-Level Agreements](https://docs.alpaca.markets/us/docs/business-trading-accounts#party-level-agreements)\nfor the party-first onboarding flow.\n',
      operationId: 'createAgreement',
    },
  })
  .get('/v1/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAssetsQuery,
    response: { 200: V1Model.getAssetsResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve All Assets',
      description: 'Returns all assets',
      operationId: 'getAssets',
    },
  })
  .get('/v1/assets/:symbol_or_asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAssetBySymbolOrIdParams,
    response: { 200: 'Asset', 404: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve an Asset by ID',
      description: 'Returns the requested asset, if found',
      operationId: 'getAssetBySymbolOrId',
    },
  })
  .get('/v1/assets/entry-requirements', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAssetEntryRequirementsQuery,
    response: { 200: V1Model.getAssetEntryRequirementsResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve Entry Requirements for requested assets',
      description: 'Returns all entry-requirements',
      operationId: 'get-asset-entry-requirements',
    },
  })
  .get('/v1/assets/fixed_income/us_corporates', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.UsCorporatesQuery,
    response: {
      200: 'UsCorporatesResp',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Assets'],
      summary: 'Get US corporates',
      description:
        'Serves the list of US corporates available at Alpaca. The response is sorted by ISIN.',
      operationId: 'UsCorporates',
    },
  })
  .get('/v1/assets/fixed_income/us_treasuries', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.UsTreasuriesQuery,
    response: {
      200: 'UsTreasuriesResp',
      400: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Assets'],
      summary: 'Get US treasuries',
      description:
        'Serves the list of US treasuries available at Alpaca. The response is sorted by ISIN.',
      operationId: 'UsTreasuries',
    },
  })
  .get('/v1/calendar', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.LegacyCalendarQuery,
    response: { 200: 'LegacyPublicCalendarResp', 400: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Calendar'],
      summary: 'Get US Market Calendar',
      description:
        'The calendar API serves the full list of market days from 1970 to 2029. It can also be queried by specifying a start and/or end time to narrow down the results. In addition to the dates, the response also contains the specific open and close times for the market days, taking into account early closures.\n',
      operationId: 'LegacyCalendar',
    },
  })
  .get('/v1/cash_interest/apr_tiers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListAPRTiersResponse', 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['Cash Interest'],
      summary: 'List APR Tiers',
      description:
        'List all available APR tiers. These tiers may be assigned to an account, and will be used to determine the interest rate paid on uninvested cash balances.',
      operationId: 'get-v1-list-apr-tiers',
    },
  })
  .get('/v1/clock', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LegacyClock', 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Calendar'],
      summary: 'Get US Market Clock',
      description:
        'The clock API serves the current market timestamp, whether or not the market is currently open, as well as the times of the next market open and close.\n',
      operationId: 'LegacyClock',
    },
  })
  .get('/v1/corporate_actions/announcements', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCorporateAnnouncementsQuery,
    response: { 200: V1Model.getCorporateAnnouncementsResponse200, 400: 'Error' },
    detail: {
      tags: ['Corporate Actions'],
      summary: 'Retrieve Announcements',
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      operationId: 'getCorporateAnnouncements',
    },
  })
  .get('/v1/corporate_actions/announcements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getGETV1CorporateActionsAnnouncementsIdParams,
    response: { 200: t.Void(), 400: t.Void(), 422: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Corporate Actions'],
      summary: 'Retrieve a Specific Announcement',
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      operationId: 'get-GET-v1-corporate_actions-announcements-id',
    },
  })
  .get('/v1/country-info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CountryInfos' },
    detail: {
      tags: ['Country Info'],
      summary: 'Retrieve countries information',
      description:
        'The Country Info API serves country information for every supported countries including risk ratings and supported crypto states where applicable.',
      operationId: 'queryCountryInfos',
    },
  })
  .get('/v1/events/accounts/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.subscribeToAccountStatusSSEQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Subscribe to Account Status Events (SSE)',
      description:
        "The accounts events API provides streaming of account changes as they occur, via SSE (server sent events). Past events can also be queried.\n\nEvents are generated for changes to the following account properties:\n- account_blocked\n- admin_configurations\n- cash_interest\n- crypto_status\n- kyc_results\n- options\n- status\n- trading_blocked\n\nOnly the changed properties are included in the event payload.\n\nQuery Parameter Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` is required if `until` specified\n- `since_id` is required if `until_id` specified\n- `since_ulid` is required if `until_ulid` specified\n- `since`, `since_id` and `since_ulid` can't be used at the same time\n\nBehavior:\nThis API supports querying a range of events, starting now or in the past. If the end of the range is in the future or not specified, the connection is kept open and future events are pushed.\n\nTo be specific:\n- if `since`, `since_id` or `since_ulid` is not specified, this will not return any historic data\n- if `until`, `until_id` or `until_ulid` is reached, the stream will end with a status of 200\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      operationId: 'subscribeToAccountStatusSSE',
    },
  })
  .get('/v1/events/journals/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.subscribeToJournalStatusSSEQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Subscribe to Journal Events (SSE) (Legacy)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to journal status updates as they get processed by our backoffice.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)\n\n---\n\nThere is no compatibility between /v1/events/journals/status and /v2/events/journals/status, the ids (ulid) are always different, and the number of events might also different\n\nPlease note that the new `/v2` endpoint, is the same as, and was originally available under `/v2beta1`.\nWe encourage all customers to adjust their codebase from that interim beta endpoint to the `/v2` stable endpoint.\nIn the near future we will setup permanent redirect from `/v2beta1` to `/v2` before we completely remove the beta endpoint.\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.\n",
      operationId: 'subscribeToJournalStatusSSE',
    },
  })
  .get('/v1/events/nta', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1EventsNtaQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Subscribe to Non-Trading Activities Events (SSE)',
      description:
        "The Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to non-trading activities updates as they get processed by our backoffice, for both end-user and firm accounts.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nYou can listen to when NTAs are pushed such as CSDs, JNLC (journals) or FEEs.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)'",
      operationId: 'get-v1-events-nta',
    },
  })
  .get('/v1/events/transfers/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.subscribeToTransferStatusSSEQuery,
    response: { 200: t.Void(), 410: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Subscribe to Transfer Events (SSE) (Legacy)',
      description:
        "**Deprecation notice**\n\nAs part of the deprecation process, the legacy transfer events API is now only available for existing broker-partners at `GET /v1/events/transfers/status` and for compatibility reasons.\n\nAll new broker partners will not have the option to use the legacy transfer events endpoint.\n\nThey should integrate with the new `/v2/events/funding/status` endpoint instead.\n\nAlso, all existing broker partners are now recommended to upgrade to the `/v2/events/funding/status` endpoint, which provides faster event delivery times.\n\n---\n\nThe Events API provides event push as well as historical queries via SSE (server sent events).\n\nYou can listen to transfer status updates as they get processed by our backoffice, for both end-user and firm accounts.\n\nHistorical events are streamed immediately if queried, and updates are pushed as events occur.\n\nQuery Params Rules:\n- `since_id` and `until_id` are deprecated and available only to select broker partners; use `since_ulid` and `until_ulid` instead\n- `since` required if `until` specified\n- `since_id` required if `until_id` specified\n- `since_ulid` required if `until_ulid` specified\n- `since`, `since_id` or `since_ulid`  can't be used at the same time\nBehavior:\n- if `since`, `since_id` or `since_ulid` not specified this will not return any historic data\n- if `until`, `until_id` or `until_ulid` reached stream will end (status 200)\n\n---\n\nNote for people using the clients generated from this OAS spec. Currently OAS-3 doesn't have full support for representing SSE style responses from an API, so if you are using a generated client and don't specify a `since` and `until` there is a good chance the generated clients will hang waiting for the response to end.\n\nIf you require the streaming capabilities we recommend not using the generated clients for this specific usecase until the OAS-3 standards come to a consensus on how to represent this correctly in OAS-3.",
      operationId: 'subscribeToTransferStatusSSE',
    },
  })
  .get('/v1/fpsl/analytics/:account_id/loans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1FpslAnalyticsAccountLoansParams,
    query: V1Model.getV1FpslAnalyticsAccountLoansQuery,
    response: {
      200: 'FPSLAnalyticsLoansResponse',
      400: 'FPSLError',
      401: 'FPSLError',
      403: 'FPSLError',
      500: 'FPSLError',
    },
    detail: {
      tags: ['FPSL Program'],
      summary: 'Read FPSL Loans Analytics for an Account',
      description:
        'Returns aggregated FPSL interest and loan-activity counts for one account over a date range. Use this for "earned so far this month" customer UIs and for supervisory spot-checks against your internal accrual model.\n\nThe `{account_id}` path parameter accepts a account UUID (aggregation for that account).',
      operationId: 'get-v1-fpsl-analytics-account-loans',
    },
  })
  .get('/v1/fpsl/loans', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1ListFpslLoansQuery,
    response: {
      200: 'ListFPSLLoansResponse',
      400: 'FPSLError',
      401: 'FPSLError',
      403: 'FPSLError',
      500: 'FPSLError',
    },
    detail: {
      tags: ['FPSL Program'],
      summary: 'List FPSL Loans',
      description:
        'Returns a list of all FPSL loans that match the specified filter criteria, ordered in ascending order by `date`, `account_number`, and `symbol`. Each entry represents a loan of a `symbol` on a given `date`, made on behalf of the specified `account_number`.',
      operationId: 'get-v1-list-fpsl-loans',
    },
  })
  .get('/v1/fpsl/tiers', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getV1ListFpslTiersResponse200,
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['FPSL Program'],
      summary: 'List FPSL Tiers',
      description: 'List all available FPSL tiers. These tiers may be assigned to an account.',
      operationId: 'get-v1-list-fpsl-tiers',
    },
  })
  .get('/v1/instant_funding', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1InstantFundingListQuery,
    response: { 200: V1Model.getV1InstantFundingListResponse200, default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Get Instant Funding List',
      description:
        'Returns a list of instant funding records based on the query parameters. The results are\npaginated, sorted, and filtered based on the parameters provided.',
      operationId: 'get-v1-instant-funding-list',
    },
  })
  .post('/v1/instant_funding', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.postV1InstantFundingHeaders,
    body: 'CreateIFTransferRequest',
    response: { 200: 'InstantFunding', 422: 'Error', default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Create an instant funding request',
      description:
        'Creates an instant funding request. The request will be processed and the funds will be\nmade available to the account in the form of a Memopost non trade activity. Upon settlement\nthe Memoposted will be corrected to a CSD activity.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one transfer. A subsequent request returns the previously created\ntransfer with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\ntransfers. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate transfers. Use a client-generated unique value (e.g. UUID).\n',
      operationId: 'post-v1-instant-funding',
    },
  })
  .get('/v1/instant_funding/:instant_funding_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1InstantFundingSingleParams,
    response: { 200: 'InstantFunding', default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Get an instant funding request',
      description: 'Returns an instant funding transfer based on the ID supplied.',
      operationId: 'get-v1-instant-funding-single',
    },
  })
  .delete('/v1/instant_funding/:instant_funding_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1InstantFundingSingleParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Cancel an instant funding request',
      description: 'Cancels a single instant funding request based on the ID supplied if possible.',
      operationId: 'delete-v1-instant-funding-single',
    },
  })
  .get('/v1/instant_funding/limits', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CorrespondentLimit', default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Get instant funding limits',
      description:
        'Returns globally configured limits for the correspondent. These limits are used to determine\nthe maximum amount that can be extended to all accounts, and reaching this limit will result\nin further requests to create instant funding requests being rejected.',
      operationId: 'get-v1-instant-funding-correspondent-limits',
    },
  })
  .get('/v1/instant_funding/limits/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1InstantFundingAccountLimitsQuery,
    response: { 200: V1Model.getV1InstantFundingAccountLimitsResponse200, default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Get instant funding account limits',
      description: 'Returns the limits for individual partner accounts.',
      operationId: 'get-v1-instant-funding-account-limits',
    },
  })
  .get('/v1/instant_funding/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1InstantFundingReportsQuery,
    response: { 200: V1Model.getV1InstantFundingReportsResponse200, default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Get instant funding report',
      description:
        'Returns instant funding reports which are to be used for daily reconciliation reporting.',
      operationId: 'get-v1-instant-funding-reports',
    },
  })
  .get('/v1/instant_funding/settlements', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1InstantFundingSettlementsQuery,
    response: { 200: 'SettlementsResponse', default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'List settlements',
      description: 'Returns all settlements filtered by status if provided.',
      operationId: 'get-v1-instant-funding-settlements',
    },
  })
  .post('/v1/instant_funding/settlements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSettlementRequest',
    response: { 200: 'SettlementResponse', default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Create a new settlement',
      description:
        'Creates a new settlement, which will trigger the reconciliation process for all included\ntransfers and their interests. There is a limit of 50,000 transfers per settlement. If more\nthan 50,000 transfers need to be settled, they should be batched in multiple settlements.',
      operationId: 'post-v1-instant-funding-settlements',
    },
  })
  .get('/v1/instant_funding/settlements/:settlement_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1InstantFundingSettlementsSingleParams,
    response: { 200: 'SettlementResponse', default: 'Error' },
    detail: {
      tags: ['Instant Funding'],
      summary: 'Get a single settlement',
      description: 'Returns the settlement specified by the path parameter.',
      operationId: 'get-v1-instant-funding-settlements-single',
    },
  })
  .get('/v1/ipos', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listIPOOfferingsQuery,
    response: { 200: 'IPOOfferingListResponse' },
    detail: {
      tags: ['IPO'],
      summary: 'List IPO Offerings',
      description:
        'Returns a paginated list of IPO offerings currently known to Alpaca.\n\nUse this endpoint to power IPO discovery surfaces (e.g. an "Upcoming IPOs" list). Real-time lifecycle changes (availability, prospectus, 60-minute mail, allocations, cancellations) are pushed over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
      operationId: 'listIPOOfferings',
    },
  })
  .get('/v1/ipos/:offering_reference', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getIPOOfferingParams,
    response: { 200: 'IPOOfferingResponse', 404: t.Void() },
    detail: {
      tags: ['IPO'],
      summary: 'Retrieve an IPO Offering',
      description:
        'Returns a single IPO offering by `offering_reference`.\n\nThe `offering_reference` value matches the one delivered on the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
      operationId: 'getIPOOffering',
    },
  })
  .get('/v1/jit/settlements', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1JitSettlementsQuery,
    response: { 200: 'SettlementsResponse', default: 'Error' },
    detail: {
      tags: ['Funding'],
      summary: 'List all JIT Settlements',
      description: 'Returns all JIT settlements filtered by status if provided.',
      operationId: 'get-v1-jit-settlements',
    },
  })
  .post('/v1/jit/settlements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateJITSettlementRequest',
    response: { 200: 'SettlementResponse', default: 'Error' },
    detail: {
      tags: ['Funding'],
      summary: 'Create a new JIT settlement',
      description:
        'Creates a new JIT settlement, which will trigger the reconciliation process for all included accounts. There is a limit of 150,000 accounts per settlement. If more than 150,000 accounts need to be settled, they should be batched in multiple settlements.\n',
      operationId: 'post-v1-jit-settlements',
    },
  })
  .get('/v1/jit/settlements/:settlement_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1JitSettlementsSingleParams,
    response: { 200: 'SettlementResponse', default: 'Error' },
    detail: {
      tags: ['Funding'],
      summary: 'Get a single JIT settlement',
      description: 'Returns the JIT settlement specified by the path parameter.',
      operationId: 'get-v1-jit-settlements-single',
    },
  })
  .get('/v1/journals', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAllJournalsQuery,
    response: {
      200: V1Model.getAllJournalsResponse200,
      400: V1Model.getAllJournalsResponse400,
      422: V1Model.getAllJournalsResponse422,
    },
    detail: {
      tags: ['Journals'],
      summary: 'Retrieve a List Journals',
      description: 'Returns an array of journal objects.',
      operationId: 'getAllJournals',
    },
  })
  .post('/v1/journals', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createJournalHeaders,
    body: 'CreateJournalRequest',
    response: {
      200: 'Journal',
      400: V1Model.createJournalResponse400,
      403: V1Model.createJournalResponse403,
      404: V1Model.createJournalResponse404,
      422: 'Error',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Create a Journal',
      description:
        'A journal can be JNLC (move cash) or JNLS (move shares), dictated by `entry_type`. Generally, journal requests are subject to approval and starts from the `pending` status. The status changes are propagated through the Event API. Under certain conditions agreed for the partner, such journal transactions that meet the criteria are executed right away.\n\n**Idempotency**: Reusing the same key with an identical request returns the\npreviously created journal without creating a duplicate. Reusing the same key with\na different request returns `422 Unprocessable Entity`.\n',
      operationId: 'createJournal',
    },
  })
  .get('/v1/journals/:journal_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1JournalsJournalIdParams,
    response: { 200: 'Journal' },
    detail: {
      tags: ['Journals'],
      summary: 'Retrieve a Single Journal Entry',
      description:
        'You can query a specific journal entry that you submitted to Alpaca by passing into the query the journal_id.\n\nWill return a journal entry if a journal entry with journal_id exists, otherwise will throw an error.',
      operationId: 'get-v1-journals-journal_id',
    },
  })
  .delete('/v1/journals/:journal_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteJournalByIdParams,
    response: { 204: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Journals'],
      summary: 'Cancel a Journal',
      description:
        'You can delete a journal only while it is `pending` or `queued`. A journal that has moved past those statuses, including one that has been executed, cannot be deleted. To reverse an executed journal, create a mirror journal entry.',
      operationId: 'deleteJournalById',
    },
  })
  .post('/v1/journals/batch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createBatchJournalHeaders,
    body: 'BatchJournalRequest',
    response: { 200: V1Model.createBatchJournalResponse200, 422: 'Error' },
    detail: {
      tags: ['Journals'],
      summary: 'Create a Batch Journal Transaction (One-to-Many)',
      description:
        'You can create a batch of journal requests by using this endpoint. This is enabled on JNLC type Journals for now only.\n\nEvery single request must be valid for the entire batch operation to succeed.\n\nIn the case of a successful request, the response will contain an array of journal objects with an extra attribute error_message in the case when a specific account fails to receive a journal.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one batch. A subsequent request returns the previously created\nbatch with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when creating\njournal batches. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate batches. Use a client-generated unique value (e.g. UUID).',
      operationId: 'createBatchJournal',
    },
  })
  .post('/v1/journals/reverse_batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReverseBatchJournalRequest',
    response: {
      200: V1Model.postV1JournalsReverseBatchResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Journals'],
      summary: 'Create a Reverse Batch Journal Transaction (Many-to-One)',
      description:
        'You can also create a batch journal request by using the following endpoint. This is enabled on JNLC for now only.\n\nNote that if there is an invalid account_id the whole batch operation will be canceled.\nEvery single request must be valid for the entire batch operation to succeed.\n\nA successful response contains an array of JNLC journal objects. If any account or entry is invalid, the whole batch operation is canceled and no per-item error result is returned.',
      operationId: 'post-v1-journals-reverse_batch',
    },
  })
  .post('/v1/oauth/authorize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthTokenRequest',
    response: {
      200: 'AuthorizeOAuthTokenResponse',
      401: V1Model.authorizeOAuthTokenResponse401,
      422: V1Model.authorizeOAuthTokenResponse422,
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Authorize an OAuth Token',
      description: 'The operation issues an OAuth code which can be used in the OAuth code flow.\n',
      operationId: 'authorizeOAuthToken',
    },
  })
  .get('/v1/oauth/clients/:client_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOAuthClientParams,
    query: V1Model.getOAuthClientQuery,
    response: { 200: 'OathClientResponse', 401: V1Model.getOAuthClientResponse401 },
    detail: {
      tags: ['OAuth'],
      summary: 'Get an OAuth client',
      description:
        'The endpoint returns the details of OAuth client to display in the authorization page.\n',
      operationId: 'getOAuthClient',
    },
  })
  .post('/v1/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthTokenRequest',
    response: {
      200: 'IssueOAuthTokenResponse',
      401: V1Model.issueOAuthTokenResponse401,
      422: V1Model.issueOAuthTokenResponse422,
    },
    detail: {
      tags: ['OAuth'],
      summary: 'Issue an OAuth token',
      description: 'The operation issues an OAuth code which can be used in the OAuth code flow.\n',
      operationId: 'issueOAuthToken',
    },
  })
  .get('/v1/options/contracts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getOptionsContractsQuery,
    response: { 200: V1Model.getOptionsContractsResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Get Option Contracts (BETA)',
      description:
        'This endpoint allows you to retrieve a list of option contracts based on various filtering criteria.\nBy default only active contracts that expire before the upcoming weekend are returned.\n',
      operationId: 'get-options-contracts',
    },
  })
  .get('/v1/options/contracts/:symbol_or_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOptionContractSymbolOrIdParams,
    response: { 200: 'OptionContract', 404: 'Error' },
    detail: {
      tags: ['Assets'],
      summary: 'Get an option contract by ID or Symbol (BETA)',
      description:
        'Get an option contract by symbol or contract ID. The symbol or id should be passed in as a path parameter.',
      operationId: 'get-option-contract-symbol_or_id',
    },
  })
  .get('/v1/rebalancing/portfolios', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1RebalancingPortfoliosQuery,
    response: {
      200: V1Model.getV1RebalancingPortfoliosResponse200,
      401: 'Error',
      403: 'Error',
      422: 'Error',
      500: V1Model.getV1RebalancingPortfoliosResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'List Portfolios',
      description:
        'Lists portfolios.\n\nWhen more than one query parameter is passed, only portfolios meeting all provided values will be returned (logical AND between parameter values).',
      operationId: 'get-v1-rebalancing-portfolios',
    },
  })
  .post('/v1/rebalancing/portfolios', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1RebalancingPortfoliosBody,
    response: {
      200: 'Portfolio',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      415: 'Error',
      422: 'Error',
      500: V1Model.postV1RebalancingPortfoliosResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Create Portfolio',
      description:
        'Creates a portfolio allocation containing securities and/or cash. Having no rebalancing conditions is allowed but the rebalance event would need to be triggered manually. Portfolios created with API may have multiple rebalance_conditions, but only one of type calendar.',
      operationId: 'post-v1-rebalancing-portfolios',
    },
  })
  .get('/v1/rebalancing/portfolios/:portfolio_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1RebalancingPortfoliosPortfolioIdParams,
    response: {
      200: 'Portfolio',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      500: V1Model.getV1RebalancingPortfoliosPortfolioIdResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Get Portfolio by ID',
      description: 'Get a portfolio by its ID.',
      operationId: 'get-v1-rebalancing-portfolios-portfolio_id',
    },
  })
  .delete('/v1/rebalancing/portfolios/:portfolio_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1RebalancingPortfoliosPortfolioIdParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      500: V1Model.deleteV1RebalancingPortfoliosPortfolioIdResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Inactivate Portfolio By ID',
      description:
        'Archives a portfolio (soft delete). Only permitted when the portfolio has no active subscriptions. Archived portfolios are hidden from the default list response and cannot be used for new subscriptions.',
      operationId: 'delete-v1-rebalancing-portfolios-portfolio_id',
    },
  })
  .patch('/v1/rebalancing/portfolios/:portfolio_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchV1RebalancingPortfoliosPortfolioIdParams,
    body: V1Model.patchV1RebalancingPortfoliosPortfolioIdBody,
    response: {
      200: 'Portfolio',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      422: 'Error',
      500: V1Model.patchV1RebalancingPortfoliosPortfolioIdResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Update Portfolio by ID',
      description:
        "Updates a portfolio. Only the fields provided are changed, and at least one of name, description, cooldown_days, weights, or rebalance_conditions is required. Omitting rebalance_conditions leaves the existing conditions unchanged; sending an empty array removes every condition. Updating a portfolio does not rebalance subscribed accounts by itself: each account is rebalanced the next time one of the portfolio's rebalance conditions is met during normal market hours, using the updated weights, and not while that account's cooldown is active. A portfolio with no rebalance conditions is rebalanced only when triggered manually.",
      operationId: 'patch-v1-rebalancing-portfolios-portfolio_id',
    },
  })
  .get('/v1/rebalancing/runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1RebalancingRunsQuery,
    response: {
      200: V1Model.getV1RebalancingRunsResponse200,
      401: 'Error',
      403: 'Error',
      422: 'Error',
      500: V1Model.getV1RebalancingRunsResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'List All Runs.',
      description: 'Lists runs.',
      operationId: 'get-v1-rebalancing-runs',
    },
  })
  .post('/v1/rebalancing/runs', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1RebalancingRunsBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      422: 'Error',
      500: V1Model.postV1RebalancingRunsResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Create Run',
      description:
        "Creates a rebalance run.\n\nOmit `weights` or provide an empty array to create a subscription-driven run using the account's active subscription. Provide a non-empty `weights` array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.\n\nThe determination of a run's orders and the execution of a run take place during normal market hours. Runs can be initiated outside normal market hours but remain `QUEUED` until normal market hours.\n\nOnly one run in a non-terminal status is allowed at any time.",
      operationId: 'post-v1-rebalancing-runs',
    },
  })
  .get('/v1/rebalancing/runs/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1RebalancingRunsRunIdParams,
    response: {
      200: 'PortfolioRun',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      500: V1Model.getV1RebalancingRunsRunIdResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Get Run by ID',
      description: 'Get a run by its ID.',
      operationId: 'get-v1-rebalancing-runs-run_id',
    },
  })
  .delete('/v1/rebalancing/runs/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1RebalancingRunsRunIdParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      500: V1Model.deleteV1RebalancingRunsRunIdResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Cancel Run by ID',
      description:
        "Cancels a run so it does not start, or is not retried. Only a run in QUEUED or IN_PROGRESS can be canceled. A run in any other status is rejected. Canceling does not stop a run that is already placing orders: those orders are not canceled, and the run's final status can replace CANCELED.",
      operationId: 'delete-v1-rebalancing-runs-run_id',
    },
  })
  .get('/v1/rebalancing/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1RebalancingSubscriptionsQuery,
    response: {
      200: V1Model.getV1RebalancingSubscriptionsResponse200,
      401: 'Error',
      403: 'Error',
      422: 'Error',
      500: V1Model.getV1RebalancingSubscriptionsResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'List All Subscriptions',
      description: 'Lists subscriptions',
      operationId: 'get-v1-rebalancing-subscriptions',
    },
  })
  .post('/v1/rebalancing/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1RebalancingSubscriptionsBody,
    response: {
      200: 'PortfolioSubscription',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      422: 'Error',
      500: V1Model.postV1RebalancingSubscriptionsResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Create Subscription',
      description:
        "Creates a subscription between an account and a portfolio.\n\n`trade_marker` is optional. Omitting it means `discretionary`. A discretionary subscription is rejected with 422 unless the correspondent's advisor is marked discretionary. Send `unsolicited` to create the subscription without that advisor flag. Existing subscriptions created before trade markers return `trade_marker: null` and their orders stay unmarked.",
      operationId: 'post-v1-rebalancing-subscriptions',
    },
  })
  .get('/v1/rebalancing/subscriptions/:subscription_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1RebalancingSubscriptionsSubscriptionIdParams,
    response: {
      200: 'PortfolioSubscription',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      500: V1Model.getV1RebalancingSubscriptionsSubscriptionIdResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Get Subscription by ID',
      description: 'Get a subscription by its ID.',
      operationId: 'get-v1-rebalancing-subscriptions-subscription_id',
    },
  })
  .delete('/v1/rebalancing/subscriptions/:subscription_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1RebalancingSubscriptionsSubscriptionIdParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      422: 'Error',
      500: V1Model.deleteV1RebalancingSubscriptionsSubscriptionIdResponse500,
    },
    detail: {
      tags: ['Rebalancing'],
      summary: 'Unsubscribe Account (Delete Subscription)',
      description: 'Deletes the subscription which stops the rebalancing of an account.',
      operationId: 'delete-v1-rebalancing-subscriptions-subscription_id',
    },
  })
  .get('/v1/reporting/eod/aggregate_positions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1ReportingEodAggregatePositionsQuery,
    response: { 200: V1Model.getV1ReportingEodAggregatePositionsResponse200 },
    detail: {
      tags: ['Reporting'],
      summary: 'Retrieve Aggregate Positions',
      description:
        "This API endpoint provides reporting data to partners for aggregate common stock and crypto positions across their account base. Partners can view historical snapshots of their holding across their entire account base. Please note that this API utilizes an 8:00 pm (EST) cutoff which aligns with the end of the Securities extended hours trading session as well as Alpaca's 24 hour Crypto trading window. Additionally, the endpoint supports indexing to help the partner efficiently filter by key information including date and symbol while being able to include or remove firm accounts.",
      operationId: 'get-v1-reporting-eod-aggregate_positions',
    },
  })
  .get('/v1/reporting/eod/cash_interest', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1GetEodCashInterestReportQuery,
    response: {
      200: 'EoDCashInterestReportResponse',
      400: 'Error',
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Reporting', 'Cash Interest'],
      summary: 'Retrieve EOD Cash Interest Details',
      description:
        "This API retrieves a list of cash interest details for the given date(s) for a single account or all accounts. End-of-day (EOD) details are typically accessible after 8:00pm Eastern Time (ET) and reflect that day's ending state across cash balances, accrued interest, accrued fees, as well as additional ancillary details.",
      operationId: 'get-v1-get-eod-cash-interest-report',
    },
  })
  .get('/v1/reporting/eod/positions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1ReportingEodPositionsQuery,
    response: { 200: V1Model.getV1ReportingEodPositionsResponse200, 422: t.Void() },
    detail: {
      tags: ['Reporting'],
      summary: 'Retrieve EOD Positions',
      description:
        "This API retrieves a comprehensive list of end-of-day positions for all accounts. End-of-day (EOD) positions are typically accessible after 4:00 am Eastern Time (ET) on the following day, providing a comprehensive view of the day's closing positions across all accounts.\nThis API currently only supports retrieving EOD positions for the last trading date.",
      operationId: 'get-v1-reporting-eod-positions',
    },
  })
  .post('/v1/testing/incoming_wires', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSimulatedIncomingWireRequest',
    response: {
      200: 'SimulatedIncomingWire',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Funding'],
      summary: 'Simulate an Incoming Wire Transfer',
      description:
        "Simulate an incoming wire transfer to fund one of your accounts, without a real sending bank.\n\nThis endpoint is **only available in the sandbox environment**. Calling it in production returns `403`. In production, incoming wires are sent by the customer's bank and cannot be created through the API.\n\nIdentify the destination account by including an FFC (For Further Credit) string `FFC <correspondent>-<account_number>` in `wire_instructions`, where `<correspondent>` is your 4-character correspondent code and `<account_number>` is the account's 9-character account number.\n\n`currency` defaults to `USD` and must match the account's base currency. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`.\n\nThe wire is created with status `QUEUED` and processed asynchronously on the next worker run.",
      operationId: 'createIncomingWire',
    },
  })
  .get('/v1/trading/accounts/:account_id/account', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTradingAccountParams,
    response: { 200: 'TradeAccount' },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve Trading Details for an Account',
      description:
        'As a broker you can view more trading details about your users.\n\nThe response is a Trading Account model.',
      operationId: 'getTradingAccount',
    },
  })
  .patch('/v1/trading/accounts/:account_id/account/configurations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchPATCHV1TradingAccountsAccountIdAccountConfigurationsParams,
    body: 'AccountConfigurations',
    response: { 200: 'AccountConfigurations' },
    detail: {
      tags: ['Trading'],
      summary: 'Update Trading Configurations for an Account',
      description:
        "You can also set the margin settings for your users' account by passing a PATCH request. By default any account with funds under $2,000 is set a margin multiplier of 1.0, and accounts with over $2,000 are set to 2.0.",
      operationId: 'patch-PATCH-v1-trading-accounts-account_id-account-configurations',
    },
  })
  .get('/v1/trading/accounts/:account_id/account/portfolio/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1TradingAccountsAccountIdAccountPortfolioHistoryParams,
    query: V1Model.getV1TradingAccountsAccountIdAccountPortfolioHistoryQuery,
    response: {
      200: 'PortfolioHistory',
      401: 'PortfolioHistoryError',
      403: 'PortfolioHistoryError',
      404: 'PortfolioHistoryError',
      422: 'PortfolioHistoryError',
      429: 'PortfolioHistoryError',
      500: 'PortfolioHistoryError',
      504: 'PortfolioHistoryError',
    },
    detail: {
      tags: ['Portfolio History'],
      summary: 'Get Account Portfolio History',
      description:
        'Returns timeseries data about equity and profit/loss (P/L) of the account in requested timespan.',
      operationId: 'get-v1-trading-accounts-account_id-account-portfolio-history',
    },
  })
  .get('/v1/trading/accounts/:account_id/limits', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AccountTradingLimitsParams,
    response: { 200: 'AccountTradingLimit', 404: t.Void() },
    detail: {
      tags: ['Trading'],
      summary: 'Retrieve real-time Trading Limits for an Account',
      description:
        'This endpoint is only available to accounts with the trading limits feature enabled, and not on JIT.\nThe daily trading limit is set at the correspondent level (or the account level) and is used as the limit for the total amount due to Alpaca on the date of settlement.\nThe limit in use returns the real time usage of this limit, based on the setup it uses the usage is calculated differently.\nIf the limit in use reaches the `daily_net_limit` or `available` is zero, further purchasing activity will be halted, however, the limit can be adjusted by reaching out to Alpaca with the proposed new limit and the reason for the change.',
      operationId: 'get-v1-account-trading-limits',
    },
  })
  .get('/v1/trading/accounts/:account_id/orders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAllOrdersForAccountParams,
    query: V1Model.getAllOrdersForAccountQuery,
    response: { 200: V1Model.getAllOrdersForAccountResponse200, 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['Trading'],
      summary: 'Retrieve a List of Orders',
      description:
        'Retrieves a list of orders for the account, filtered by the supplied query parameters.\n\nEndpoint defaults to open orders if no parameters are provided.',
      operationId: 'getAllOrdersForAccount',
    },
  })
  .post('/v1/trading/accounts/:account_id/orders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createOrderForAccountParams,
    body: 'CreateOrderRequest',
    response: {
      200: 'Order',
      400: 'Error',
      403: V1Model.createOrderForAccountResponse403,
      404: 'Error',
      422: t.Void(),
    },
    detail: {
      tags: ['Trading'],
      summary: 'Create an Order for an Account',
      description:
        'Creating an order for your end customer. Each trading request must pass in the account_id in the URL.\n\n- Note that when submitting crypto orders, `market`, `limit` and `stop_limit` orders are supported while the supported `time_in_force` values are `gtc`, and `ioc`.\n- For equities and crypto we accept fractional orders as well with either `notional` or `qty` provided.\n- Note that submitting an options order is only available for partners who have been enabled for Options BETA.\n- For multi-leg options orders (`order_class: mleg`), `commission` is a per-contract rate charged on the option contracts in the strategy, and `commission_type: qty` is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission.\n- In case of Fixed Income, only `market` and `limit` order types with `day` `time_in_force` are supported, and order replacement is not supported.\nNote that submitting Fixed Income orders is only available for partners who have been enabled for Fixed Income.\n- Note that submitting DMA orders (using `advanced_instructions` with `algorithm: DMA`) is only available for partners/correspondents who have been enabled for DMA.\n- For IPO indications of interest (`asset_class: "ipo"`), the `symbol` is the offering reference returned by [`GET /v1/ipos`](#operation/listIPOOfferings) (e.g. `FI111225`). IPO orders are notional-only (`notional` required, `qty` must be omitted), buy-side, `market` type, and `gtc` time_in_force. Indications of interest can be replaced or canceled while the offering is open via [`PATCH /v1/trading/accounts/{account_id}/orders/{order_id}`](#operation/replaceOrderForAccount) and [`DELETE /v1/trading/accounts/{account_id}/orders/{order_id}`](#operation/deleteOrderForAccount).',
      operationId: 'createOrderForAccount',
    },
  })
  .delete('/v1/trading/accounts/:account_id/orders', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAllOrdersForAccountParams,
    response: { 207: V1Model.deleteAllOrdersForAccountResponse207, 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['Trading'],
      summary: 'Cancel all Open Orders For an Account',
      description:
        'Attempts to cancel all open orders. A response will be provided for each order that is attempted to be cancelled.',
      operationId: 'deleteAllOrdersForAccount',
    },
  })
  .get('/v1/trading/accounts/:account_id/orders/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrderForAccountParams,
    response: { 200: 'Order', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['Trading'],
      summary: 'Retrieve an Order by its ID',
      description: 'Retrieves a single order for the given order_id.',
      operationId: 'getOrderForAccount',
    },
  })
  .delete('/v1/trading/accounts/:account_id/orders/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteOrderForAccountParams,
    response: { 204: t.Void(), 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['Trading'],
      summary: 'Cancel an Open Order',
      description:
        'Attempts to cancel an open order. If the order is no longer cancelable (for example if the status is "filled"), the server will respond with status 422, and reject the request.\n\nUpon acceptance of the cancel request, it returns status 204.',
      operationId: 'deleteOrderForAccount',
    },
  })
  .patch('/v1/trading/accounts/:account_id/orders/:order_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.replaceOrderForAccountParams,
    body: 'UpdateOrderRequest',
    response: { 200: 'Order', 400: 'Error', 403: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Trading'],
      summary: 'Replace an Order',
      description:
        'Replaces a single order with updated parameters. Each parameter overrides the corresponding attribute of the existing order. The other attributes remain the same as the existing order.\n\nA success return code from a replaced order does NOT guarantee the existing open order has been replaced. If the existing open order is filled before the replacing (new) order reaches the execution venue, the replacing (new) order is rejected, and these events are sent in the trade_updates stream channel found [here](https://docs.alpaca.markets/reference/subscribetotradev2sse).\n\nWhile an order is being replaced, the account\'s buying power is reduced by the larger of the two orders that have been placed (the old order being replaced, and the newly placed order to replace it). If you are replacing a buy entry order with a higher limit price than the original order, the buying power is calculated based on the newly placed order. If you are replacing it with a lower limit price, the buying power is calculated based on the old order.\n\nNote: Order cannot be replaced when the status is `accepted`, `pending_new`, `pending_cancel` or `pending_replace`.\n\nNote: Notional orders for non-IPO asset classes cannot be replaced. Any attempt to modify a non-IPO notional order via this endpoint will be rejected; cancel it and submit a new one instead.\n\nNote: IPO indications of interest (`asset_class: "ipo"`) **are** notional and **can** be replaced via this endpoint by providing a new `notional` value. `qty` and `notional` are mutually exclusive on a single replace request.\n\nNote that submitting DMA orders (using `advanced_instructions` with `algorithm: DMA`) is only available for partners/correspondents who have been enabled for DMA.',
      operationId: 'replaceOrderForAccount',
    },
  })
  .post('/v1/trading/accounts/:account_id/orders/estimation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1TradingAccountsAccountIdOrdersEstimationParams,
    body: V1Model.getV1TradingAccountsAccountIdOrdersEstimationBody,
    response: { 200: 'Order' },
    detail: {
      tags: ['Trading'],
      summary: 'Estimate an Order',
      description:
        "Order estimation endpoint will display, based on user's account balance, the estimated quantity and price they will receive for their notional order.\n\nFor LCT - customer's order will include the Alpaca swap_fee, while correspondent side swap_fee is configurable in the API call. Utilizing this API does not result in a real order and after the calculation - the user's buying power reverts to the previous state.\n\nResponses and Errors are the same as with the Orders API\n\nPlease note that the estimation is based on the market condition at the time of submission and a live order will differ. The output should be considered indicative.\n\n**Note:** This does not support Crypto or non-market orders at this time.",
      operationId: 'get-v1-trading-accounts-account_id-orders-estimation',
    },
  })
  .get('/v1/trading/accounts/:account_id/orders:by_client_order_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrderByClientOrderIdForAccountParams,
    query: V1Model.getOrderByClientOrderIdForAccountQuery,
    response: { 200: 'Order', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['Trading'],
      summary: 'Retrieves a single order specified by the client order ID.',
      description: 'Retrieves a single order specified by the client order ID.',
      operationId: 'getOrderByClientOrderIdForAccount',
    },
  })
  .get('/v1/trading/accounts/:account_id/positions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPositionsForAccountParams,
    response: { 200: V1Model.getPositionsForAccountResponse200 },
    detail: {
      tags: ['Trading'],
      summary: 'List Open Positions for an Account',
      description: 'List open positions for an account',
      operationId: 'getPositionsForAccount',
    },
  })
  .delete('/v1/trading/accounts/:account_id/positions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.closeAllPositionsForAccountParams,
    query: V1Model.closeAllPositionsForAccountQuery,
    response: { 207: V1Model.closeAllPositionsForAccountResponse207, 422: 'Error', 500: 'Error' },
    detail: {
      tags: ['Trading'],
      summary: 'Close All Positions for an Account',
      description:
        "Closes (liquidates) all of the account's open long and short positions. The 207 response contains one result per position: `body` is the closing Order when `status` is 200, otherwise the error describing why that position was not closed.",
      operationId: 'closeAllPositionsForAccount',
    },
  })
  .get('/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPositionsForAccountBySymbolParams,
    response: { 200: 'Position', 404: t.Void() },
    detail: {
      tags: ['Trading'],
      summary: 'Get an Open Position for account by Symbol or AssetId',
      description: "Retrieves the account's open position for the given symbol or asset_id.",
      operationId: 'getPositionsForAccountBySymbol',
    },
  })
  .delete(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.closePositionForAccountBySymbolParams,
      query: V1Model.closePositionForAccountBySymbolQuery,
      response: { 200: 'Order' },
      detail: {
        tags: ['Trading'],
        summary: 'Close a Position for an Account',
        description:
          "Closes (liquidates) the account's open position for the given symbol. Works for both long and short positions.",
        operationId: 'closePositionForAccountBySymbol',
      },
    },
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/do-not-exercise',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.optionDoNotExerciseParams,
      body: 'DoNotExerciseRequest',
      response: { 200: 'DoNotExerciseResponse', 403: 'Error', 422: 'Error' },
      detail: {
        tags: ['Trading'],
        summary: 'Do Not Exercise an Options Position',
        description:
          'This endpoint enables users to submit a do-not-exercise (DNE) instruction for a held option contract, preventing automatic exercise at expiry.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. This endpoint allows users to override that behavior.\nDNE requests will be processed immediately once received. DNE requests submitted between market close and midnight will be rejected to avoid any confusion about when the instruction will take effect.\nTo cancel a DNE request or to submit an exercise instruction, please contact our support team.',
        operationId: 'optionDoNotExercise',
      },
    },
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/exercise',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.optionExerciseParams,
      body: 'ExerciseRequest',
      response: { 200: 'ExerciseResponse', 403: 'Error' },
      detail: {
        tags: ['Trading'],
        summary: 'Exercise an Options Position',
        description:
          'This endpoint enables users to exercise a held option contract, converting it into the underlying asset based on the specified terms.\nAll available held shares of this option contract will be exercised.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry.\nExercise requests will be processed immediately once received. Exercise requests submitted between market close and midnight will be rejected to avoid any confusion about when the exercise will settle.\nTo cancel an exercise request or to submit a Do-not-exercise (DNE) instruction, you can use the do-not-exercise endpoint or contact our support team.',
        operationId: 'optionExercise',
      },
    },
  )
  .get('/v1/trading/accounts/:account_id/watchlists', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAllWatchlistsForAccountParams,
    response: { 200: V1Model.getAllWatchlistsForAccountResponse200 },
    detail: {
      tags: ['Watchlist'],
      summary: 'Retrieve all Watchlists for an Account',
      description: 'Fetch a list of all watchlists currently in an account.',
      operationId: 'getAllWatchlistsForAccount',
    },
  })
  .post('/v1/trading/accounts/:account_id/watchlists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createWatchlistForAccountParams,
    body: 'CreateWatchlistRequest',
    response: { 200: 'Watchlist', 422: 'Error' },
    detail: {
      tags: ['Watchlist'],
      summary: 'Create a New Watchlist for an Account',
      description: 'Returns the watchlist object',
      operationId: 'createWatchlistForAccount',
    },
  })
  .get('/v1/trading/accounts/:account_id/watchlists/:watchlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWatchlistForAccountByIdParams,
    response: { 200: 'Watchlist' },
    detail: {
      tags: ['Watchlist'],
      summary: 'Manage watchlists',
      description: 'Retrieve Watchlist by ID',
      operationId: 'getWatchlistForAccountById',
    },
  })
  .put('/v1/trading/accounts/:account_id/watchlists/:watchlist_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.replaceWatchlistForAccountByIdParams,
    body: 'CreateWatchlistRequest',
    response: { 200: 'Watchlist', 422: 'Error' },
    detail: {
      tags: ['Watchlist'],
      summary: 'Update a Watchlist',
      description:
        'Replace entirely the set of securities contained in the watchlist while optionally renaming it. Destructive operation.',
      operationId: 'replaceWatchlistForAccountById',
    },
  })
  .post('/v1/trading/accounts/:account_id/watchlists/:watchlist_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1TradingAccountsAccountIdWatchlistsWatchlistIdParams,
    body: V1Model.postV1TradingAccountsAccountIdWatchlistsWatchlistIdBody,
    response: { 200: 'Watchlist', 404: t.Void(), 422: 'Error' },
    detail: {
      tags: ['Watchlist'],
      summary: 'Add an Asset to a Watchlist',
      description: 'Adds an asset to an existing watchlist.',
      operationId: 'post-v1-trading-accounts-account_id-watchlists-watchlist_id',
    },
  })
  .delete('/v1/trading/accounts/:account_id/watchlists/:watchlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteWatchlistFromAccountByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Watchlist'],
      summary: 'Remove a Watchlist',
      description: 'Irrevocably delete a watchlist.',
      operationId: 'deleteWatchlistFromAccountById',
    },
  })
  .delete('/v1/trading/accounts/:account_id/watchlists/:watchlist_id/:symbol', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDELETEV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Watchlist'],
      summary: 'Remove a Symbol from a Watchlist',
      description: 'Delete one entry for an asset by symbol name',
      operationId: 'delete-DELETE-v1-trading-accounts-account_id-watchlists-watchlist_id-symbol',
    },
  })
  .get('/v1/transfers/jit/:ledger_id/balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1TransfersJitLedgerIdBalancesParams,
    query: V1Model.getV1TransfersJitLedgerIdBalancesQuery,
    response: { 200: V1Model.getV1TransfersJitLedgerIdBalancesResponse200 },
    detail: {
      tags: ['Funding'],
      summary: 'Retrieve JIT Ledger Balances',
      description: 'Returns an array of objects that correspond to each ledger account.',
      operationId: 'get-v1-transfers-jit-ledger_id-balances',
    },
  })
  .get('/v1/transfers/jit/ledgers', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getV1TransfersJitLedgersResponse200 },
    detail: {
      tags: ['Funding'],
      summary: 'Retrieve JIT Ledgers',
      description:
        'Returns an array of objects that correspond to each ledger account, each of which contains the following attributes.',
      operationId: 'get-v1-transfers-jit-ledgers',
    },
  })
  .get('/v1/transfers/jit/limits', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DailyTradingLimit' },
    detail: {
      tags: ['Funding'],
      summary: 'Retrieve Daily Trading Limits',
      description:
        'The JIT Securities daily trading limit is set at the correspondent level and is used as the limit for the total amount due to Alpaca on the date of settlement. The limit in use returns the real time usage of this limit and is calculated by taking the net of trade and non-trade activity inflows and outflows. If the limit in use reaches the daily net limit, further purchasing activity will be halted, however, the limit can be adjusted by reaching out to Alpaca with the proposed new limit and the reason for the change. The limit is reset at the start of every trading day at 8.00 PM ET',
      operationId: 'get-v1-transfers-jit-limits',
    },
  })
  .get('/v1/transfers/jit/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1TransfersJitReportsQuery,
    response: { 200: 'JITReportDownloadURL' },
    detail: {
      tags: ['Funding'],
      summary: 'Retrieve JIT Reports',
      description:
        'Retrieves a JIT report for the requested report type and system date. By default, the report is returned inline. For large reports, use response_type=download_url to receive a temporary signed download URL.\n\nGenerated SDKs return the JSON response. To retrieve a report through an SDK, set response_type=download_url and download the file from `url`.\n',
      operationId: 'get-v1-transfers-jit-reports',
    },
  })
  .get('/v1/wallets/fees/estimate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getCryptoTransferEstimateQuery,
    response: { 200: V1Model.getCryptoTransferEstimateResponse200, default: 'Error' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Returns the estimated gas fee for a proposed transaction.',
      description:
        'Returns the estimated on-chain network (gas) fee for a proposed crypto withdrawal at current chain conditions. Pass the `asset`, `from_address`, `to_address`, and `amount` you intend to send; the response reports the network fee that would be charged for the corresponding transaction.',
      operationId: 'getCryptoTransferEstimate',
    },
  })
  .get('/v1/wallets/travel-rule/vasps', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchVASPsQuery,
    response: { 200: 'SearchVASPsResponse' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Search for VASPs',
      description:
        "Search for Virtual Asset Service Providers, or crypto exchanges, on Notabene's network.\nThis endpoint can be used to find the VASP DID for your beneficiary's exchange when submitting\ntravel rule information for your whitelisted wallets. Use the `q` parameter to search for exchanges.",
      operationId: 'searchVASPs',
    },
  })
