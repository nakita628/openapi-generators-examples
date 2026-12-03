import { t, type UnwrapSchema } from 'elysia'
import {
  AccountStatusRequestSchema,
  AchInstructionSchema,
  AmRequestStatusResponseSchema,
  AsynchronousInstructionResponseSchema,
  CancelInstructionSchema,
  ComplexAssetTransferInstructionSchema,
  ComplexAssetTransferInstructionV2Schema,
  CountrySchema,
  DeleteBankInstructionSchema,
  DepositFundsInstructionSchema,
  DepositFundsPollingResponseSchema,
  DividendDTOSchema,
  DwacInstructionSchema,
  DwacInstructionV2Schema,
  EddaInstructionSchema,
  ExternalPositionTransferSchema,
  ExternalPositionTransferV2Schema,
  FileDetailsResponseSchema,
  FopInstructionSchema,
  FopInstructionV2Schema,
  InstructionPollingResponseSchema,
  InstructionResponseSchema,
  InternalCashTransferInstructionSchema,
  InternalPositionTransferInstructionSchema,
  IsaTransferInstructionSchema,
  LoginMessageRequestSchema,
  OpenBankingInstructionSchema,
  PendingTasksResponseSchema,
  PredefinedDestinationInstructionSchema,
  QueryBankInstructionSchema,
  QueryBankInstructionResponseSchema,
  QueryIRAContributionsSchema,
  QueryIRAContributionsResponseSchema,
  QueryRecentInstructionResponseSchema,
  QueryRecentInstructionsSchema,
  QueryRecentRecurringEventResponseSchema,
  QueryRecentRecurringEventsSchema,
  QueryRecurringInstructionsSchema,
  QueryRecurringInstructionsResponseSchema,
  QueryWithdrawableAmountsResponseSchema,
  QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
  QueryWithdrawableCashEquitySchema,
  QueryWithdrawableCashEquityResponseSchema,
  QueryWithdrawableFundsSchema,
  RegistrationTasksResponseSchema,
  RequestDetailsRequestSchema,
  RequiredFormsRequestSchema,
  ResponseFileResponseSchema,
  StatusResponseSchema,
  TaskActionResponseSchema,
  TaxVoucherDTOSchema,
  TraditionalBankInstructionVerificationSchema,
  WithdrawFundsInstructionSchema,
  WithdrawalBankInstructionSchema,
} from '../../components/schemas'

export const GwModel = {
  listAccountsQuery: t.Object({
    accountId: t.Optional(t.String()),
    externalId: t.Optional(t.String()),
  }),
  listAccountsResponse200: t.Union([FileDetailsResponseSchema, ResponseFileResponseSchema]),
  getAccountsTasksParams: t.Object({ accountId: t.String() }),
  getAccountsTasksQuery: t.Object({
    type: t.Optional(t.UnionEnum(['pending', 'registration'], { default: 'registration' })),
  }),
  getAccountsTasksResponse200: t.Union([
    RegistrationTasksResponseSchema,
    PendingTasksResponseSchema,
  ]),
  createAccountsTasksParams: t.Object({ accountId: t.String() }),
  createAccountsTasksResponse200: t.Array(TaskActionResponseSchema),
  updateAccountsTasksParams: t.Object({ accountId: t.String() }),
  updateAccountsTasksResponse200: t.Array(TaskActionResponseSchema),
  createBalancesQueryParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createBalancesQueryBody: t.Object({
    instructionType: t.Literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
    instruction: QueryWithdrawableCashEquitySchema,
  }),
  createBalancesQueryResponse201: QueryWithdrawableCashEquityResponseSchema,
  createBankInstructionsParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createBankInstructionsBody: t.Object({
    instructionType: t.UnionEnum(
      [
        'ACH_INSTRUCTION',
        'OPEN_BANKING_INSTRUCTION',
        'WITHDRAWAL_INSTRUCTION',
        'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
        'DELETE_BANK_INSTRUCTION',
        'PREDEFINED_DESTINATION_INSTRUCTION',
        'EDDA_INSTRUCTION',
      ],
      { default: undefined },
    ),
    instruction: t.Union([
      TraditionalBankInstructionVerificationSchema,
      AchInstructionSchema,
      OpenBankingInstructionSchema,
      WithdrawalBankInstructionSchema,
      DeleteBankInstructionSchema,
      PredefinedDestinationInstructionSchema,
      EddaInstructionSchema,
    ]),
  }),
  createBankInstructionsQueryParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createBankInstructionsQueryBody: t.Object({
    instructionType: t.UnionEnum(
      ['QUERY_BANK_INSTRUCTION', 'QUERY_RECENT_RECURRING_EVENTS', 'QUERY_RECURRING_INSTRUCTIONS'],
      { default: undefined },
    ),
    instruction: t.Union([
      QueryBankInstructionSchema,
      QueryRecentRecurringEventsSchema,
      QueryRecurringInstructionsSchema,
    ]),
  }),
  createBankInstructionsQueryResponse201: t.Union([
    QueryRecentRecurringEventResponseSchema,
    QueryBankInstructionResponseSchema,
    QueryRecurringInstructionsResponseSchema,
  ]),
  bulkBankInstructionsParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  bulkBankInstructionsBody: t.Object({
    instructionType: t.UnionEnum(
      [
        'ACH_INSTRUCTION',
        'OPEN_BANKING_INSTRUCTION',
        'WITHDRAWAL_INSTRUCTION',
        'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
        'DELETE_BANK_INSTRUCTION',
        'PREDEFINED_DESTINATION_INSTRUCTION',
        'EDDA_INSTRUCTION',
      ],
      { default: undefined },
    ),
    instructions: t.Array(t.Unknown()),
  }),
  createExternalAssetTransfersParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createExternalAssetTransfersBody: t.Object({
    instructionType: t.UnionEnum(
      ['DWAC', 'FOP', 'COMPLEX_ASSET_TRANSFER', 'EXTERNAL_POSITION_TRANSFER', 'ISA_TRANSFER'],
      { default: undefined },
    ),
    instruction: t.Union([
      FopInstructionSchema,
      DwacInstructionSchema,
      ComplexAssetTransferInstructionSchema,
      ExternalPositionTransferSchema,
      IsaTransferInstructionSchema,
    ]),
  }),
  bulkExternalAssetTransfersParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  bulkExternalAssetTransfersBody: t.Object({
    instructionType: t.UnionEnum(
      ['DWAC', 'FOP', 'COMPLEX_ASSET_TRANSFER', 'EXTERNAL_POSITION_TRANSFER'],
      { default: undefined },
    ),
    instructions: t.Array(t.Unknown()),
  }),
  createExternalCashTransfersParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createExternalCashTransfersBody: t.Object({
    instructionType: t.UnionEnum(['DEPOSIT', 'WITHDRAWAL'], { default: undefined }),
    instruction: t.Union([DepositFundsInstructionSchema, WithdrawFundsInstructionSchema]),
  }),
  createExternalCashTransfersQueryParams: t.Object({
    'client-id': t.String({ example: 'abc123' }),
  }),
  createExternalCashTransfersQueryBody: t.Object({
    instructionType: t.UnionEnum(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS'], {
      default: undefined,
    }),
    instruction: t.Union([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
  }),
  createExternalCashTransfersQueryResponse201: t.Union([
    QueryWithdrawableAmountsResponseSchema,
    QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
  ]),
  createExternalCashTransfersQueryResponse202: AsynchronousInstructionResponseSchema,
  bulkExternalCashTransfersParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  bulkExternalCashTransfersBody: t.Object({
    instructionType: t.UnionEnum(['DEPOSIT', 'WITHDRAWAL'], { default: undefined }),
    instructions: t.Array(t.Unknown()),
  }),
  createInstructionsCancelParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createInstructionsCancelBody: t.Object({
    instructionType: t.Literal('CANCEL_INSTRUCTION'),
    instruction: CancelInstructionSchema,
  }),
  bulkInstructionsCancelParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  bulkInstructionsCancelBody: t.Object({
    instructionType: t.Literal('CANCEL_INSTRUCTION'),
    instructions: t.Array(t.Unknown()),
  }),
  createInstructionsQueryParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createInstructionsQueryBody: t.Object({
    instructionType: t.Literal('QUERY_RECENT_INSTRUCTIONS'),
    instruction: QueryRecentInstructionsSchema,
  }),
  createInternalAssetTransfersParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createInternalAssetTransfersBody: t.Object({
    instructionType: t.Literal('INTERNAL_POSITION_TRANSFER'),
    instruction: InternalPositionTransferInstructionSchema,
  }),
  bulkInternalAssetTransfersParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  bulkInternalAssetTransfersBody: t.Object({
    instructionType: t.Literal('INTERNAL_POSITION_TRANSFER'),
    instructions: t.Array(t.Unknown()),
  }),
  createInternalCashTransfersParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createInternalCashTransfersBody: t.Object({
    instructionType: t.Literal('INTERNAL_CASH_TRANSFER'),
    instruction: InternalCashTransferInstructionSchema,
  }),
  bulkInternalCashTransfersParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  bulkInternalCashTransfersBody: t.Object({
    instructionType: t.Literal('INTERNAL_CASH_TRANSFER'),
    instructions: t.Array(t.Unknown()),
  }),
  applyCSVHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  verifyCSVHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  createSsoBrowserSessionsHeaders: t.Object({
    authorization: t.String({ example: 'Bearer eyJ0eXAiOiJKV1...' }),
  }),
  createSsoSessionsHeaders: t.Object({
    authorization: t.String({ example: 'Bearer eyJ0eXAiOiJKV1...' }),
  }),
  createStatementsHeaders: t.Object({
    authorization: t.String({ example: 'Bearer eyJ0eXAiOiJKV1...' }),
  }),
  createTaxDocumentsHeaders: t.Object({
    authorization: t.String({ example: 'Bearer eyJ0eXAiOiJKV1...' }),
  }),
  createTaxVoucherRequestsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ example: '550e8400-e29b-41d4-a716-446655440000' })),
  }),
  createTaxVoucherRequestsResponse200: t.Array(TaxVoucherDTOSchema),
  createTradeConfirmationsHeaders: t.Object({
    authorization: t.String({ example: 'Bearer eyJ0eXAiOiJKV1...' }),
  }),
  createExternalAssetTransfers_2Params: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  createExternalAssetTransfers_2Body: t.Object({
    instructionType: t.UnionEnum(
      ['DWAC', 'FOP', 'COMPLEX_ASSET_TRANSFER', 'EXTERNAL_POSITION_TRANSFER'],
      { default: undefined },
    ),
    instruction: t.Union([
      FopInstructionV2Schema,
      DwacInstructionV2Schema,
      ComplexAssetTransferInstructionV2Schema,
      ExternalPositionTransferV2Schema,
    ]),
  }),
  bulkExternalAssetTransfers_2Params: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  bulkExternalAssetTransfers_2Body: t.Object({
    instructionType: t.UnionEnum(
      ['DWAC', 'FOP', 'COMPLEX_ASSET_TRANSFER', 'EXTERNAL_POSITION_TRANSFER'],
      { default: undefined },
    ),
    instructions: t.Array(t.Unknown()),
  }),
  getAccountsStatusParams: t.Object({ accountId: t.String() }),
  updateAccountsStatusParams: t.Object({ accountId: t.String() }),
  getRequestsStatusParams: t.Object({
    requestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRequestsStatusQuery: t.Object({
    type: t.UnionEnum(['response', 'update'], { default: undefined }),
  }),
  getRequestsStatusResponse200: t.Union([AmRequestStatusResponseSchema, StatusResponseSchema]),
  updateRequestsStatusParams: t.Object({
    requestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  listAccountsLoginMessagesQuery: t.Object({ loginMessageRequest: LoginMessageRequestSchema }),
  listAccountsStatusQuery: t.Object({ accountStatusRequest: AccountStatusRequestSchema }),
  getAccountsDetailsParams: t.Object({ accountId: t.String() }),
  getAccountsKycParams: t.Object({ accountId: t.String() }),
  getAccountsLoginMessagesParams: t.Object({ accountId: t.String() }),
  getAccountsLoginMessagesQuery: t.Object({ type: t.Optional(t.String()) }),
  getClientInstructionsParams: t.Object({
    'client-id': t.String({ example: 'abc123' }),
    clientInstructionId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: -1988905739,
    }),
  }),
  getClientInstructionsResponse200: t.Union([
    InstructionPollingResponseSchema,
    InstructionResponseSchema,
    QueryRecentInstructionResponseSchema,
    DepositFundsPollingResponseSchema,
    QueryIRAContributionsResponseSchema,
  ]),
  listEnumerationsComplexAssetTransferParams: t.Object({
    'client-id': t.String({ example: 'abc123' }),
  }),
  listEnumerationsComplexAssetTransferQuery: t.Object({ instructionType: t.String() }),
  getEnumerationsParams: t.Object({
    enumeration: t.UnionEnum(
      [
        'exchange-bundles',
        'business-and-occupation',
        'employee-track',
        'fin-info-ranges',
        'acats',
        'aton',
        'market-data',
        'edd-avt',
        'prohibited-country',
        'employee-plans',
        'questionnaires',
        'security-questions',
        'quiz-questions',
        'wire-instructions',
        'product-country-bundles',
        'countries',
        'states',
        'identification',
      ],
      {
        description:
          '<ul><li>exchange-bundles - query most up to date list of exchange-bundles for tradingPermissions</li><li>business-and-occupation - list of occupation and employerBusiness for employmentDetails</li><li>employee-track - query most up to date companyId for account. For affiliation details, if company has an existing IBKR Employee Track account</li><li>fin-info-ranges - query most up to date range IDs by currency for annualNetIncome, netWorth, liquidNetWorth</li><li>acats - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>aton - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>market-data - query most up to date values for brokerId and brokerName. Used if funding via ATON Canada extPositionsTransfers</li><li>edd-avt - query questions associated with EDD (Enhanced Due Diligence) or AVT (Additional Verification) tasks assigned to an account</li><li>prohibited-country - view list of prohibited countries. Applicants that reside in prohibited country are restricted from opening an account with IBKR. Error will be thrown IF legalResidenceCountry, OR country (included within Residence, mailingAddress and employerAddress, taxResidency node) is a prohibited country</li><li>employee-plans - view EPA that are linked to master account (applicable IF offering SEP IRA accounts)</li><li>questionnaires - obtain list of questionnaires</li><li>security-questions - obtain list of questions supported for IBKR security questions</li><li>quiz-questions - obtain list of questions associated with IBKR knowledge assessment</li><li>wire-instructions - obtain list of wire instructions</li><li>product-country-bundles - obtain list of product country bundles</li><li>countries - obtain list of countries</li><li>states - obtain list of states</li><li>identification - obtain catalog of required ID documents by country (including MiFIR rules). Pass type=mifir and one or more citizenship params to instead obtain the MiFIR-required ID document(s) for the given citizenship(s)</li></ul>',
        default: undefined,
      },
    ),
  }),
  getEnumerationsQuery: t.Object({
    currency: t.Optional(t.String()),
    ibEntity: t.Optional(t.String()),
    mdStatusNonPro: t.Optional(t.String()),
    'form-number': t.Optional(t.String()),
    language: t.Optional(
      t.UnionEnum(
        ['en', 'ar', 'de', 'es', 'fr', 'he', 'hu', 'it', 'ja', 'nl', 'pt', 'ru', 'zh_CN', 'zh_TW'],
        { default: undefined },
      ),
    ),
    accountId: t.Optional(t.String()),
    userName: t.Optional(t.String()),
    type: t.Optional(t.String()),
    citizenship: t.Optional(t.Array(t.String())),
  }),
  listFormsQuery: t.Object({
    formNo: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    getDocs: t.Optional(t.String()),
    fromDate: t.Optional(t.String()),
    toDate: t.Optional(t.String()),
    language: t.Optional(t.String()),
    projection: t.Optional(t.UnionEnum(['PAYLOAD', 'DOCS', 'NONE'], { default: 'NONE' })),
  }),
  listFormsRequiredFormsQuery: t.Object({ requiredFormsRequest: RequiredFormsRequestSchema }),
  getInstructionSetsParams: t.Object({
    'client-id': t.String({ example: 'abc123' }),
    instructionSetId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: -1988905739,
    }),
  }),
  getInstructionsParams: t.Object({
    'client-id': t.String({ example: 'abc123' }),
    instructionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: -1988905739 }),
  }),
  getInstructionsResponse200: t.Union([
    InstructionPollingResponseSchema,
    InstructionResponseSchema,
    QueryRecentInstructionResponseSchema,
    DepositFundsPollingResponseSchema,
    QueryIRAContributionsResponseSchema,
  ]),
  listParticipatingBanksParams: t.Object({ 'client-id': t.String({ example: 'abc123' }) }),
  listParticipatingBanksQuery: t.Object({ type: t.String() }),
  listRequestsQuery: t.Object({ requestDetails: RequestDetailsRequestSchema }),
  getAccountRestrictionsQuery: t.Object({
    masterUserName: t.String({ maxLength: 64, example: 'user1' }),
    accountId: t.String({ maxLength: 64, example: 'U1000000' }),
    isEmpTrack: t.Optional(t.String({ example: 'T' })),
  }),
  getAccountRestrictionsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  getMasterRestrictionIdsQuery: t.Object({
    masterUserName: t.String({ maxLength: 64, example: 'user1' }),
    isEmpTrack: t.Optional(t.String({ example: 'T' })),
  }),
  getMasterRestrictionIdsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  getListDetailsQuery: t.Object({
    masterUserName: t.String({ maxLength: 64, example: 'user1' }),
    listId: t.Integer({ format: 'int64', minimum: 1, maximum: 2147483647, example: 2001 }),
    isEmpTrack: t.Optional(t.String({ example: 'T' })),
  }),
  getListDetailsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  getMasterListIdsQuery: t.Object({
    masterUserName: t.String({ maxLength: 64, example: 'user1' }),
    isEmpTrack: t.Optional(t.String({ example: 'T' })),
  }),
  getMasterListIdsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  getRestrictionDetailsQuery: t.Object({
    masterUserName: t.String({ maxLength: 64, example: 'user1' }),
    restrictionId: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1001,
    }),
    isEmpTrack: t.Optional(t.String({ example: 'T' })),
  }),
  getRestrictionDetailsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  getRestrictionScopeQuery: t.Object({
    masterUserName: t.String({ maxLength: 64, example: 'user1' }),
    restrictionId: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1001,
    }),
    isEmpTrack: t.Optional(t.String({ example: 'T' })),
  }),
  getRestrictionScopeHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  getUserRestrictionsQuery: t.Object({
    masterUserName: t.String({ maxLength: 64, example: 'user1' }),
    userName: t.String({ maxLength: 64, example: 'user1' }),
    isEmpTrack: t.Optional(t.String({ example: 'T' })),
  }),
  getUserRestrictionsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
    }),
  }),
  listStatementsAvailableQuery: t.Object({ accountId: t.String({ example: 'UXXXX' }) }),
  listStatementsAvailableHeaders: t.Object({
    authorization: t.String({ example: 'Bearer eyJ0eXAiOiJKV1...' }),
  }),
  listTaxDocumentsAvailableQuery: t.Object({
    accountId: t.String({ example: 'UXXXX' }),
    year: t.String({ example: '2024' }),
  }),
  listTaxDocumentsAvailableHeaders: t.Object({
    authorization: t.String({ example: 'Bearer eyJ0eXAiOiJKV1...' }),
  }),
  getActiveCountryListHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ example: '550e8400-e29b-41d4-a716-446655440000' })),
  }),
  getActiveCountryListResponse200: t.Array(CountrySchema),
  fetchDividends_1Query: t.Object({
    custAcctId: t.String(),
    year: t.String(),
    countryCode: t.String(),
  }),
  fetchDividends_1Headers: t.Object({
    'x-request-id': t.Optional(t.String({ example: '550e8400-e29b-41d4-a716-446655440000' })),
  }),
  fetchDividends_1Response200: t.Array(DividendDTOSchema),
  getYearsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ example: '550e8400-e29b-41d4-a716-446655440000' })),
  }),
  getYearsResponse200: t.Array(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2023 }),
  ),
  downloadFileParams: t.Object({ requestPublicId: t.String() }),
  downloadFileHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ example: '550e8400-e29b-41d4-a716-446655440000' })),
  }),
  getCurrentState_1Params: t.Object({ requestPublicId: t.String() }),
  getCurrentState_1Headers: t.Object({
    'x-request-id': t.Optional(t.String({ example: '550e8400-e29b-41d4-a716-446655440000' })),
  }),
  listTradeConfirmationsAvailableQuery: t.Object({ accountId: t.String({ example: 'UXXXX' }) }),
  listTradeConfirmationsAvailableHeaders: t.Object({
    authorization: t.String({ example: 'Bearer eyJ0eXAiOiJKV1...' }),
  }),
  getValidationsUsernamesParams: t.Object({ username: t.String() }),
} as const

export type GwModel = { [k in keyof typeof GwModel]: UnwrapSchema<(typeof GwModel)[k]> }
