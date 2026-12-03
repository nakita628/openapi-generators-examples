import { Elysia, t } from 'elysia'
import {
  AcatsPositionV2Schema,
  AccountDataSchema,
  AccountDetailsResponseSchema,
  AccountRestrictionsResponseSchema,
  AccountStatusBulkResponseSchema,
  AccountStatusRequestSchema,
  AccountStatusResponseSchema,
  AchInstructionSchema,
  AmRequestStatusResponseSchema,
  AnswerResponseSchema,
  ArrayNodeSchema,
  AssociatedEntitySchema,
  AssociatedPersonSchema,
  AsynchronousInstructionResponseSchema,
  AsynchronousInstructionSetResponseSchema,
  Au10TixDetailResponseSchema,
  AvailableStatementDatesDataSchema,
  AvailableTaxFormsDataSchema,
  BulkMultiStatusResponseSchema,
  CSVResponseSchema,
  CancelInstructionSchema,
  CashAmountV2Schema,
  ComplexAssetTransferInstructionSchema,
  ComplexAssetTransferInstructionV2Schema,
  ContraBrokerInfoRefSchema,
  CountrySchema,
  CreateBrowserSessionResponseSchema,
  CreateSessionResponseSchema,
  DeleteBankInstructionSchema,
  DepositDetailsSchema,
  DepositFundsInstructionSchema,
  DepositFundsPollingResponseSchema,
  DepositFundsPollingResultSchema,
  DividendDTOSchema,
  DwacInstructionSchema,
  DwacInstructionV2Schema,
  EchoResponseSchema,
  EddaInstructionSchema,
  EntityIRABeneSchema,
  EnumerationResponseSchema,
  ErrorResponseSchema,
  ExternalPositionTransferSchema,
  ExternalPositionTransferV2Schema,
  FileDataSchema,
  FileDetailsResponseSchema,
  FopInstructionSchema,
  FopInstructionV2Schema,
  FormDetailsSchema,
  FormFileResponseSchema,
  FormPayloadSchema,
  GetAvailableStmtDatesResponseSchema,
  GetAvailableTaxFormsResponseSchema,
  GetAvailableTradeConfirmationDatesResponseSchema,
  GetBrokerListResponseSchema,
  GetParticipatingListResponseSchema,
  GetStatementsResponseSchema,
  IndividualIRABeneSchema,
  InstructionPollingResponseSchema,
  InstructionResponseSchema,
  InstructionResultSchema,
  InternalCashTransferInstructionSchema,
  InternalPositionTransferInstructionSchema,
  InternalServerErrorResponseSchema,
  IsaTransferInstructionSchema,
  ListDetailsResponseSchema,
  ListEntrySchema,
  ListEntryParamsSchema,
  LoginMessageSchema,
  LoginMessageRequestSchema,
  LoginMessageResponseSchema,
  MasterListEntrySchema,
  MasterListIdsResponseSchema,
  MasterRestrictionEntrySchema,
  MasterRestrictionsResponseSchema,
  NonDisclosedDetailRefSchema,
  OpenBankingInstructionSchema,
  OpenBankingInstructionResultDetailsSchema,
  PendingTaskSchema,
  PendingTasksResponseSchema,
  PollingInstructionResultSchema,
  PredefinedDestinationInstructionSchema,
  QueryBankInstructionSchema,
  QueryBankInstructionResponseSchema,
  QueryBankInstructionResultSchema,
  QueryIRAContributionsSchema,
  QueryIRAContributionsResponseSchema,
  QueryIRAContributionsResultSchema,
  QueryRecentInstructionResponseSchema,
  QueryRecentInstructionResultSchema,
  QueryRecentInstructionsSchema,
  QueryRecentRecurringEventResponseSchema,
  QueryRecentRecurringEventResultSchema,
  QueryRecentRecurringEventsSchema,
  QueryRecurringInstructionsSchema,
  QueryRecurringInstructionsResponseSchema,
  QueryRecurringInstructionsResultSchema,
  QueryWithdrawableAmountsInstructionResultSchema,
  QueryWithdrawableAmountsResponseSchema,
  QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
  QueryWithdrawableAmountsWithoutOriginHoldResultSchema,
  QueryWithdrawableCashEquitySchema,
  QueryWithdrawableCashEquityResponseSchema,
  QueryWithdrawableCashEquityResultSchema,
  QueryWithdrawableFundsSchema,
  QuestionnaireResponseSchema,
  RecurringInstructionDetailRefSchema,
  RegistrationTaskSchema,
  RegistrationTasksResponseSchema,
  RequestDetailSchema,
  RequestDetailsRequestSchema,
  RequestDetailsResponseSchema,
  RequestInfoResponseSchema,
  RequiredFormsRequestSchema,
  RequiredFormsResponseSchema,
  ResponseFileResponseSchema,
  RestrictionDetailsResponseSchema,
  RestrictionInfoSchema,
  RestrictionRuleSchema,
  RestrictionScopeResponseSchema,
  RuleParamSchema,
  StatusResponseSchema,
  StmtRequestSchema,
  SynchronousInstructionResponseSchema,
  TaskActionSchema,
  TaskActionResponseSchema,
  TaxFormRequestSchema,
  TaxFormResponseSchema,
  TaxFormTypeSchema,
  TaxVoucherDTOSchema,
  TradeConfirmationRequestSchema,
  TradeConfirmationResponseSchema,
  TradingInstrumentRefSchema,
  TradingInstrumentV2Schema,
  TraditionalBankInstructionVerificationSchema,
  UserNameAvailableResponseSchema,
  UserRestrictionsResponseSchema,
  WithdrawFundsInstructionSchema,
  WithdrawalBankInstructionSchema,
  WithdrawalInstructionResultDetailsSchema,
} from '../../components/schemas'
import { GwModel } from './model'

export const gw = new Elysia()
  .model({
    AcatsPositionV2: AcatsPositionV2Schema,
    AccountData: AccountDataSchema,
    AccountDetailsResponse: AccountDetailsResponseSchema,
    AccountRestrictionsResponse: AccountRestrictionsResponseSchema,
    AccountStatusBulkResponse: AccountStatusBulkResponseSchema,
    AccountStatusRequest: AccountStatusRequestSchema,
    AccountStatusResponse: AccountStatusResponseSchema,
    AchInstruction: AchInstructionSchema,
    AmRequestStatusResponse: AmRequestStatusResponseSchema,
    AnswerResponse: AnswerResponseSchema,
    ArrayNode: ArrayNodeSchema,
    AssociatedEntity: AssociatedEntitySchema,
    AssociatedPerson: AssociatedPersonSchema,
    AsynchronousInstructionResponse: AsynchronousInstructionResponseSchema,
    AsynchronousInstructionSetResponse: AsynchronousInstructionSetResponseSchema,
    Au10TixDetailResponse: Au10TixDetailResponseSchema,
    AvailableStatementDatesData: AvailableStatementDatesDataSchema,
    AvailableTaxFormsData: AvailableTaxFormsDataSchema,
    BulkMultiStatusResponse: BulkMultiStatusResponseSchema,
    CSVResponse: CSVResponseSchema,
    CancelInstruction: CancelInstructionSchema,
    CashAmountV2: CashAmountV2Schema,
    ComplexAssetTransferInstruction: ComplexAssetTransferInstructionSchema,
    ComplexAssetTransferInstructionV2: ComplexAssetTransferInstructionV2Schema,
    ContraBrokerInfoRef: ContraBrokerInfoRefSchema,
    Country: CountrySchema,
    CreateBrowserSessionResponse: CreateBrowserSessionResponseSchema,
    CreateSessionResponse: CreateSessionResponseSchema,
    DeleteBankInstruction: DeleteBankInstructionSchema,
    DepositDetails: DepositDetailsSchema,
    DepositFundsInstruction: DepositFundsInstructionSchema,
    DepositFundsPollingResponse: DepositFundsPollingResponseSchema,
    DepositFundsPollingResult: DepositFundsPollingResultSchema,
    DividendDTO: DividendDTOSchema,
    DwacInstruction: DwacInstructionSchema,
    DwacInstructionV2: DwacInstructionV2Schema,
    EchoResponse: EchoResponseSchema,
    EddaInstruction: EddaInstructionSchema,
    EntityIRABene: EntityIRABeneSchema,
    EnumerationResponse: EnumerationResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    ExternalPositionTransfer: ExternalPositionTransferSchema,
    ExternalPositionTransferV2: ExternalPositionTransferV2Schema,
    FileData: FileDataSchema,
    FileDetailsResponse: FileDetailsResponseSchema,
    FopInstruction: FopInstructionSchema,
    FopInstructionV2: FopInstructionV2Schema,
    FormDetails: FormDetailsSchema,
    FormFileResponse: FormFileResponseSchema,
    FormPayload: FormPayloadSchema,
    GetAvailableStmtDatesResponse: GetAvailableStmtDatesResponseSchema,
    GetAvailableTaxFormsResponse: GetAvailableTaxFormsResponseSchema,
    GetAvailableTradeConfirmationDatesResponse: GetAvailableTradeConfirmationDatesResponseSchema,
    GetBrokerListResponse: GetBrokerListResponseSchema,
    GetParticipatingListResponse: GetParticipatingListResponseSchema,
    GetStatementsResponse: GetStatementsResponseSchema,
    IndividualIRABene: IndividualIRABeneSchema,
    InstructionPollingResponse: InstructionPollingResponseSchema,
    InstructionResponse: InstructionResponseSchema,
    InstructionResult: InstructionResultSchema,
    InternalCashTransferInstruction: InternalCashTransferInstructionSchema,
    InternalPositionTransferInstruction: InternalPositionTransferInstructionSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    IsaTransferInstruction: IsaTransferInstructionSchema,
    ListDetailsResponse: ListDetailsResponseSchema,
    ListEntry: ListEntrySchema,
    ListEntryParams: ListEntryParamsSchema,
    LoginMessage: LoginMessageSchema,
    LoginMessageRequest: LoginMessageRequestSchema,
    LoginMessageResponse: LoginMessageResponseSchema,
    MasterListEntry: MasterListEntrySchema,
    MasterListIdsResponse: MasterListIdsResponseSchema,
    MasterRestrictionEntry: MasterRestrictionEntrySchema,
    MasterRestrictionsResponse: MasterRestrictionsResponseSchema,
    NonDisclosedDetailRef: NonDisclosedDetailRefSchema,
    OpenBankingInstruction: OpenBankingInstructionSchema,
    OpenBankingInstructionResultDetails: OpenBankingInstructionResultDetailsSchema,
    PendingTask: PendingTaskSchema,
    PendingTasksResponse: PendingTasksResponseSchema,
    PollingInstructionResult: PollingInstructionResultSchema,
    PredefinedDestinationInstruction: PredefinedDestinationInstructionSchema,
    QueryBankInstruction: QueryBankInstructionSchema,
    QueryBankInstructionResponse: QueryBankInstructionResponseSchema,
    QueryBankInstructionResult: QueryBankInstructionResultSchema,
    QueryIRAContributions: QueryIRAContributionsSchema,
    QueryIRAContributionsResponse: QueryIRAContributionsResponseSchema,
    QueryIRAContributionsResult: QueryIRAContributionsResultSchema,
    QueryRecentInstructionResponse: QueryRecentInstructionResponseSchema,
    QueryRecentInstructionResult: QueryRecentInstructionResultSchema,
    QueryRecentInstructions: QueryRecentInstructionsSchema,
    QueryRecentRecurringEventResponse: QueryRecentRecurringEventResponseSchema,
    QueryRecentRecurringEventResult: QueryRecentRecurringEventResultSchema,
    QueryRecentRecurringEvents: QueryRecentRecurringEventsSchema,
    QueryRecurringInstructions: QueryRecurringInstructionsSchema,
    QueryRecurringInstructionsResponse: QueryRecurringInstructionsResponseSchema,
    QueryRecurringInstructionsResult: QueryRecurringInstructionsResultSchema,
    QueryWithdrawableAmountsInstructionResult: QueryWithdrawableAmountsInstructionResultSchema,
    QueryWithdrawableAmountsResponse: QueryWithdrawableAmountsResponseSchema,
    QueryWithdrawableAmountsWithoutOriginHoldResponse:
      QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
    QueryWithdrawableAmountsWithoutOriginHoldResult:
      QueryWithdrawableAmountsWithoutOriginHoldResultSchema,
    QueryWithdrawableCashEquity: QueryWithdrawableCashEquitySchema,
    QueryWithdrawableCashEquityResponse: QueryWithdrawableCashEquityResponseSchema,
    QueryWithdrawableCashEquityResult: QueryWithdrawableCashEquityResultSchema,
    QueryWithdrawableFunds: QueryWithdrawableFundsSchema,
    QuestionnaireResponse: QuestionnaireResponseSchema,
    RecurringInstructionDetailRef: RecurringInstructionDetailRefSchema,
    RegistrationTask: RegistrationTaskSchema,
    RegistrationTasksResponse: RegistrationTasksResponseSchema,
    RequestDetail: RequestDetailSchema,
    RequestDetailsRequest: RequestDetailsRequestSchema,
    RequestDetailsResponse: RequestDetailsResponseSchema,
    RequestInfoResponse: RequestInfoResponseSchema,
    RequiredFormsRequest: RequiredFormsRequestSchema,
    RequiredFormsResponse: RequiredFormsResponseSchema,
    ResponseFileResponse: ResponseFileResponseSchema,
    RestrictionDetailsResponse: RestrictionDetailsResponseSchema,
    RestrictionInfo: RestrictionInfoSchema,
    RestrictionRule: RestrictionRuleSchema,
    RestrictionScopeResponse: RestrictionScopeResponseSchema,
    RuleParam: RuleParamSchema,
    StatusResponse: StatusResponseSchema,
    StmtRequest: StmtRequestSchema,
    SynchronousInstructionResponse: SynchronousInstructionResponseSchema,
    TaskAction: TaskActionSchema,
    TaskActionResponse: TaskActionResponseSchema,
    TaxFormRequest: TaxFormRequestSchema,
    TaxFormResponse: TaxFormResponseSchema,
    TaxFormType: TaxFormTypeSchema,
    TaxVoucherDTO: TaxVoucherDTOSchema,
    TradeConfirmationRequest: TradeConfirmationRequestSchema,
    TradeConfirmationResponse: TradeConfirmationResponseSchema,
    TradingInstrumentRef: TradingInstrumentRefSchema,
    TradingInstrumentV2: TradingInstrumentV2Schema,
    TraditionalBankInstructionVerification: TraditionalBankInstructionVerificationSchema,
    UserNameAvailableResponse: UserNameAvailableResponseSchema,
    UserRestrictionsResponse: UserRestrictionsResponseSchema,
    WithdrawFundsInstruction: WithdrawFundsInstructionSchema,
    WithdrawalBankInstruction: WithdrawalBankInstructionSchema,
    WithdrawalInstructionResultDetails: WithdrawalInstructionResultDetailsSchema,
  })
  .get('/gw/api/v1/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: GwModel.listAccountsQuery,
    response: {
      200: GwModel.listAccountsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Retrieve Processed Application',
      description:
        'Retrieve the application request and IBKR response data based on IBKR accountId or externalId. Only available for accounts that originate via API<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listAccounts',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/accounts', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'StatusResponse',
      202: 'RequestInfoResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      422: 'StatusResponse',
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Create Account',
      description:
        'Submit account application. This will create brokerage account for the end user.<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createAccounts',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .patch('/gw/api/v1/accounts', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'StatusResponse',
      202: 'RequestInfoResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      422: 'StatusResponse',
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Update Account',
      description:
        'Update information for an existing accountId<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'updateAccounts',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/accounts/documents', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'StatusResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      422: 'StatusResponse',
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Submit General Agreements And Disclosures',
      description:
        'Provides mechanism to submit Agreements and Disclosures to IBKR once a day instead of with each application. We store these documents on the servers and will use them for new application requests submitted that day.<ul><li>Documents will need to be submitted once a day (before the Applications are submitted). PDFs will be displayed and submitted as is- no changes/edits will be made to the actual PDF files.</li><li>This end-point will not process any Tax Form Documents. Tax Form document should be submitted with every application</li><li>If submitted in the morning, you only need to include the Tax Form attachment for each applicant. Otherwise, you will need to include PDFs with each application (Create Account).</li></ul><br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createAccountsDocuments',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/accounts/:accountId/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GwModel.getAccountsTasksParams,
    query: GwModel.getAccountsTasksQuery,
    response: {
      200: GwModel.getAccountsTasksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Get Registration Tasks',
      description:
        'Query registration tasks assigned to account and pending tasks that are required for account approval<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsTasks',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/accounts/:accountId/tasks', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.createAccountsTasksParams,
    response: {
      200: GwModel.createAccountsTasksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Assign Tasks',
      description:
        'Task can be assigned from this api<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createAccountsTasks',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .patch('/gw/api/v1/accounts/:accountId/tasks', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.updateAccountsTasksParams,
    response: {
      200: GwModel.updateAccountsTasksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Update Tasks Status',
      description:
        'Task status can be updated from this api<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'updateAccountsTasks',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/balances/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createBalancesQueryParams,
    body: GwModel.createBalancesQueryBody,
    response: {
      201: GwModel.createBalancesQueryResponse201,
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Third Parties Cash Balances'],
      summary: 'View Cash Balances',
      description:
        'View available cash for withdrawal and account equity value by accountId<br><br>**Scope**: `balances.read`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createBalancesQuery',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/bank-instructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createBankInstructionsParams,
    body: GwModel.createBankInstructionsBody,
    response: {
      202: 'AsynchronousInstructionResponse',
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Manage Bank Instructions',
      description:
        "Create or delete bank instructions by accountId. ACH, Open Banking, Withdrawal (against an existing Open Banking deposit), Traditional Bank Instruction Verification, Predefined Destination, and eDDA are supported for 'Create'.<br><br>**Scope**: `bank-instructions.write`<br>**Security Policy**: `Signed JWT`",
      operationId: 'createBankInstructions',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/bank-instructions/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createBankInstructionsQueryParams,
    body: GwModel.createBankInstructionsQueryBody,
    response: {
      201: GwModel.createBankInstructionsQueryResponse201,
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'View Bank Instructions',
      description:
        'View active bank instructions for an accountId.<br><br>**Scope**: `bank-instructions.read`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createBankInstructionsQuery',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/bank-instructions:bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.bulkBankInstructionsParams,
    body: GwModel.bulkBankInstructionsBody,
    response: {
      202: 'AsynchronousInstructionSetResponse',
      207: 'BulkMultiStatusResponse',
      400: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary:
        'Creates Multiple Banking Instructions(ach, Open-banking, Withdrawal, Delete, Traditional-bank-instruction-verification, Predefined-destination-instruction, Edda)',
      description: '<br>**Scope**: `bank-instructions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkBankInstructions',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/echo/signed-jwt', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EchoResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Utilities Echo'],
      summary: 'Echo A Request With Signed JWT Security Policy Back After Validation.',
      description: '<br>**Scope**: `echo.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createEchoSignedJwt',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/external-asset-transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createExternalAssetTransfersParams,
    body: GwModel.createExternalAssetTransfersBody,
    response: {
      202: 'AsynchronousInstructionResponse',
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Externally (ACATS, ATON, FOP, DWAC, Complex Asset Transfer)',
      description:
        'Initiate request to submit external position transfer. Methods- ACATS, ATON, Basic FOP, FOP, DWAC. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers/<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createExternalAssetTransfers',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/external-asset-transfers:bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.bulkExternalAssetTransfersParams,
    body: GwModel.bulkExternalAssetTransfersBody,
    response: {
      202: 'AsynchronousInstructionSetResponse',
      207: 'BulkMultiStatusResponse',
      400: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Asset Transfers (Fop, DWAC And Complex Asset Transfer)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkExternalAssetTransfers',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/external-cash-transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createExternalCashTransfersParams,
    body: GwModel.createExternalCashTransfersBody,
    response: {
      202: 'AsynchronousInstructionResponse',
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Transfer Cash Externally',
      description:
        'Initiate request to deposit or withdrawal between IBKR account and bank account. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createExternalCashTransfers',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/external-cash-transfers/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createExternalCashTransfersQueryParams,
    body: GwModel.createExternalCashTransfersQueryBody,
    response: {
      201: GwModel.createExternalCashTransfersQueryResponse201,
      202: GwModel.createExternalCashTransfersQueryResponse202,
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'View Cash Balances',
      description:
        'View available cash for withdrawal with and without margin loan by accountId<br><br>**Scope**: `transfers.read`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createExternalCashTransfersQuery',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/external-cash-transfers:bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.bulkExternalCashTransfersParams,
    body: GwModel.bulkExternalCashTransfersBody,
    response: {
      202: 'AsynchronousInstructionSetResponse',
      207: 'BulkMultiStatusResponse',
      400: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Cash Transfers (Deposit And Withdraw Fund)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkExternalCashTransfers',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/instructions/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createInstructionsCancelParams,
    body: GwModel.createInstructionsCancelBody,
    response: {
      201: 'SynchronousInstructionResponse',
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Cancel Request',
      description:
        'Cancel request by instructionId.<br><br>**Scope**: `instructions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createInstructionsCancel',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/instructions/cancel:bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.bulkInstructionsCancelParams,
    body: GwModel.bulkInstructionsCancelBody,
    response: {
      202: 'AsynchronousInstructionSetResponse',
      207: 'BulkMultiStatusResponse',
      400: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Cancel Instructions',
      description: '<br>**Scope**: `instructions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkInstructionsCancel',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/instructions/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createInstructionsQueryParams,
    body: GwModel.createInstructionsQueryBody,
    response: {
      202: 'AsynchronousInstructionResponse',
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Get Transaction History',
      description:
        'Query list of recent transactions (up to 30 days) based on accountId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createInstructionsQuery',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/internal-asset-transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createInternalAssetTransfersParams,
    body: GwModel.createInternalAssetTransfersBody,
    response: {
      202: 'AsynchronousInstructionResponse',
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Internally',
      description:
        'Transfer positions internally between two accounts with Interactive Brokers<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createInternalAssetTransfers',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/internal-asset-transfers:bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.bulkInternalAssetTransfersParams,
    body: GwModel.bulkInternalAssetTransfersBody,
    response: {
      202: 'AsynchronousInstructionSetResponse',
      207: 'BulkMultiStatusResponse',
      400: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Internal Asset Transfers Between The Provided Account Id Pairs',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkInternalAssetTransfers',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/internal-cash-transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createInternalCashTransfersParams,
    body: GwModel.createInternalCashTransfersBody,
    response: {
      201: 'SynchronousInstructionResponse',
      202: 'AsynchronousInstructionResponse',
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Transfer Cash Internally',
      description:
        'Transfer cash internally between two accounts with Interactive Brokers.<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createInternalCashTransfers',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/internal-cash-transfers:bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.bulkInternalCashTransfersParams,
    body: GwModel.bulkInternalCashTransfersBody,
    response: {
      202: 'AsynchronousInstructionSetResponse',
      207: 'BulkMultiStatusResponse',
      400: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Internal Cash Transfers Between The Provided Account Id Pairs',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkInternalCashTransfers',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/restrictions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GwModel.applyCSVHeaders,
    response: { 200: 'CSVResponse' },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Apply PTC CSV',
      description:
        'Applies previously verified CSV changes. Requires two tokens:\n\n**Authorization header** — RS256-signed JWT containing an `accountId` claim, used to identify the master account. A missing or invalid token does not return HTTP 401; the request proceeds and fails at validation with `success: false`.\n\n**Request body** — a separate RS256-signed JWT (validity: 1 minute) whose payload contains the request claims (`userName`, `requestId`, `payload`, and optionally `isEmpTrack`). The `requestId` must match a prior successful `/csv/v2/verify` call.\n\nFailures that occur before the body JWT payload is parsed (inactive token, missing payload) return `success: false` without a `requestId` field.<br><br>**Scope**: `restrictions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'applyCSV',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/restrictions/verify', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GwModel.verifyCSVHeaders,
    response: { 200: 'CSVResponse' },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Verify PTC CSV',
      description:
        'Validates CSV content without applying changes. Must be called before `/csv/v2/apply` with the same `requestId`.\n\nThe master account identity is resolved from the `accountId` claim in the Authorization header JWT. Do not include `masterAcctId` in the request body.\n\nA missing or invalid Authorization header does not return HTTP 401. The request proceeds and fails at validation with `success: false, message: "Master account not specified and not emp track"` unless `isEmpTrack: T` is set in the body.<br><br>**Scope**: `restrictions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'verifyCSV',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/sso-browser-sessions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GwModel.createSsoBrowserSessionsHeaders,
    response: {
      200: 'CreateBrowserSessionResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Authorization SSO Browser Sessions'],
      summary: 'Create SSO Browser Session.',
      description:
        '<br>**Scope**: `sso-browser-sessions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createSsoBrowserSessions',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/sso-sessions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GwModel.createSsoSessionsHeaders,
    response: {
      200: 'CreateSessionResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Authorization SSO Sessions'],
      summary: 'Create A New SSO Session On Behalf Of An End-user.',
      description: '<br>**Scope**: `sso-sessions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createSsoSessions',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/statements', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GwModel.createStatementsHeaders,
    body: 'StmtRequest',
    response: {
      200: 'GetStatementsResponse',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Reports'],
      summary: 'Generates Statements In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.read` OR `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createStatements',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/tax-documents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GwModel.createTaxDocumentsHeaders,
    body: 'TaxFormRequest',
    response: {
      200: 'TaxFormResponse',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Reports'],
      summary: 'Fetch Tax Forms In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createTaxDocuments',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/tax-vouchers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GwModel.createTaxVoucherRequestsHeaders,
    response: {
      200: GwModel.createTaxVoucherRequestsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Create Tax Voucher Requests',
      description:
        'Creates tax voucher requests from a signed JWT payload. The request body must be a signed OAuth2 JWT (text/plain) whose decoded payload contains the list of tax voucher requests.<br><br>**Scope**: `tax-vouchers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createTaxVoucherRequests',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v1/trade-confirmations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GwModel.createTradeConfirmationsHeaders,
    body: 'TradeConfirmationRequest',
    response: {
      200: 'TradeConfirmationResponse',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Reports'],
      summary: 'Fetch Trade Confirmations In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createTradeConfirmations',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v2/external-asset-transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.createExternalAssetTransfers_2Params,
    body: GwModel.createExternalAssetTransfers_2Body,
    response: {
      202: 'AsynchronousInstructionResponse',
      400: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Externally (FOP, DWAC, Complex Asset Transfer)',
      description:
        'Initiate request to submit external position transfer. Methods- Basic FOP, FOP, DWAC. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers/<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createExternalAssetTransfers_2',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .post('/gw/api/v2/external-asset-transfers:bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GwModel.bulkExternalAssetTransfers_2Params,
    body: GwModel.bulkExternalAssetTransfers_2Body,
    response: {
      202: 'AsynchronousInstructionSetResponse',
      207: 'BulkMultiStatusResponse',
      400: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Asset Transfers (Fop, DWAC And Complex Asset Transfer)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkExternalAssetTransfers_2',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/accounts/:accountId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.getAccountsStatusParams,
    response: {
      200: 'AccountStatusResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Get Status By Account',
      description:
        'Query status of account by accountId<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsStatus',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .patch('/gw/api/v1/accounts/:accountId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.updateAccountsStatusParams,
    response: {
      200: 'AccountStatusResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Update Status By Account',
      description:
        'Query status of account by accountId<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'updateAccountsStatus',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/requests/:requestId/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GwModel.getRequestsStatusParams,
    query: GwModel.getRequestsStatusQuery,
    response: {
      200: GwModel.getRequestsStatusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Utilities'],
      summary: 'Get Status Of A Request',
      description:
        'Returns status for account management request<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getRequestsStatus',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .patch('/gw/api/v1/requests/:requestId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.updateRequestsStatusParams,
    response: {
      200: 'AmRequestStatusResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Utilities'],
      summary: 'Update Status Of An Am Request',
      description:
        'This api will be used to update the status of am request<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'updateRequestsStatus',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/accounts/login-messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: GwModel.listAccountsLoginMessagesQuery,
    response: {
      200: 'LoginMessageResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Get Login Messages',
      description:
        'Query all accounts associated with ‘Client ID’ that have incomplete login message<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listAccountsLoginMessages',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/accounts/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: GwModel.listAccountsStatusQuery,
    response: {
      200: 'AccountStatusBulkResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Get Account Status: Bulk Request',
      description:
        "Query status of all accounts associated with ‘Client ID'<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'listAccountsStatus',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/accounts/:accountId/details', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.getAccountsDetailsParams,
    response: {
      200: 'AccountDetailsResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Get Account Information',
      description: '<br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsDetails',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/accounts/:accountId/kyc', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.getAccountsKycParams,
    response: {
      200: 'Au10TixDetailResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Retrieve Au10Tix URL',
      description:
        'Generate URL address to complete real-time KYC verification using Au10Tix<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsKyc',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/accounts/:accountId/login-messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GwModel.getAccountsLoginMessagesParams,
    query: GwModel.getAccountsLoginMessagesQuery,
    response: {
      200: 'LoginMessageResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Accounts'],
      summary: 'Get Login Message By Account',
      description:
        'Query login messages assigned by accountId<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsLoginMessages',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/client-instructions/:clientInstructionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.getClientInstructionsParams,
    response: {
      200: GwModel.getClientInstructionsResponse200,
      208: 'InstructionResponse',
      404: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Get Status For ClientInstructionId',
      description:
        'Retrieve status of request by clientInstructionId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getClientInstructions',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/echo/https', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EchoResponse', 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Utilities Echo'],
      summary: 'Echo A Request With HTTPS Security Policy Back After Validation.',
      description: '<br>**Scope**: `echo.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listEchoHttps',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/enumerations/complex-asset-transfer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GwModel.listEnumerationsComplexAssetTransferParams,
    query: GwModel.listEnumerationsComplexAssetTransferQuery,
    response: { 200: 'GetBrokerListResponse', 400: t.Void(), 500: 'InternalServerErrorResponse' },
    detail: {
      tags: ['Account Management Utilities'],
      summary: 'Get A List Of Participating Brokers For The Given Asset Type',
      description:
        'Get list of brokers supported for given asset transfer type<br><br>**Scope**: `enumerations.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listEnumerationsComplexAssetTransfer',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/enumerations/:enumerationType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GwModel.getEnumerationsParams,
    query: GwModel.getEnumerationsQuery,
    response: {
      200: 'EnumerationResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Utilities'],
      summary: 'Get Enumerations',
      description:
        'Used to query list of enumerations for attributes included within extPositionsTransfers, occupation, employerBusiness, financialInformation, affiliationDetails, tradingPermissions, etc.<br><br>**Scope**: `accounts.read` OR `enumerations.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getEnumerations',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/forms', ({ query }) => { throw new Error('Not implemented') }, {
    query: GwModel.listFormsQuery,
    response: {
      200: 'FormFileResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Utilities'],
      summary: 'Get Forms',
      description:
        'Get forms<br><br>**Scope**: `accounts.read` OR `forms.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listForms',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/forms/required-forms', ({ query }) => { throw new Error('Not implemented') }, {
    query: GwModel.listFormsRequiredFormsQuery,
    response: {
      200: 'RequiredFormsResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Utilities'],
      summary: 'Get Required Forms',
      description:
        'Get required forms<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listFormsRequiredForms',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/instruction-sets/:instructionSetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.getInstructionSetsParams,
    response: { 200: 'BulkMultiStatusResponse', 404: t.Void(), 500: 'InternalServerErrorResponse' },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Get Status For InstructionSetId',
      description:
        'Retrieve status of all requests associated with instructionSetId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getInstructionSets',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/instructions/:instructionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.getInstructionsParams,
    response: {
      200: GwModel.getInstructionsResponse200,
      208: 'InstructionResponse',
      404: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Banking'],
      summary: 'Get Status For InstructionId',
      description:
        'Retrieve status of request by instructionId<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getInstructions',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/participating-banks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GwModel.listParticipatingBanksParams,
    query: GwModel.listParticipatingBanksQuery,
    response: {
      200: 'GetParticipatingListResponse',
      400: t.Void(),
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Account Management Utilities'],
      summary: 'Get Participating Banks',
      description:
        'Get list of banks which support banking connection with Interactive Brokers.<br><br>**Scope**: `enumerations.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listParticipatingBanks',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: GwModel.listRequestsQuery,
    response: {
      200: 'RequestDetailsResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Utilities'],
      summary: "Get Requests' Details By Timeframe",
      description:
        "Fetch Requests' Details By Timeframe<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'listRequests',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/restrictions/account', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.getAccountRestrictionsQuery,
    headers: GwModel.getAccountRestrictionsHeaders,
    response: {
      200: 'AccountRestrictionsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction IDs For An Account',
      description:
        "Returns all restriction IDs for the given account. The account must be the caller's master account or a direct sub-account. Returns 403 for both unauthorized and non-existent accounts to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'getAccountRestrictions',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/restrictions/ids', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.getMasterRestrictionIdsQuery,
    headers: GwModel.getMasterRestrictionIdsHeaders,
    response: {
      200: 'MasterRestrictionsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: "Get Restriction IDs Created By The Caller's Master Account",
      description:
        "Returns all restriction IDs created by the authenticated caller's own master account (or employer, in emp-track mode), same as the PTC portal's Restrictions page. Each entry includes a `byOperator` flag distinguishing IB(operator)-created restrictions from Client-created ones.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'getMasterRestrictionIds',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/restrictions/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.getListDetailsQuery,
    headers: GwModel.getListDetailsHeaders,
    response: {
      200: 'ListDetailsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get List Details',
      description:
        'Returns list metadata and instrument entries. The list must be owned by the caller. Returns 403 for both unauthorized and non-existent lists to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getListDetails',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/restrictions/lists/ids', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.getMasterListIdsQuery,
    headers: GwModel.getMasterListIdsHeaders,
    response: {
      200: 'MasterListIdsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: "Get List IDs Created By The Caller's Master Account",
      description:
        "Returns all list IDs created by the authenticated caller's own master account (or employer, in emp-track mode), same as the PTC portal's Lists page.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'getMasterListIds',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/restrictions/restriction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.getRestrictionDetailsQuery,
    headers: GwModel.getRestrictionDetailsHeaders,
    response: {
      200: 'RestrictionDetailsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction Details',
      description:
        'Returns full details of a restriction including rules. The restriction must be owned by the caller. Returns 403 for both unauthorized and non-existent restrictions to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getRestrictionDetails',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/restrictions/restriction-scope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.getRestrictionScopeQuery,
    headers: GwModel.getRestrictionScopeHeaders,
    response: {
      200: 'RestrictionScopeResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction Scope',
      description:
        "Returns a restriction's scope (`Active For Family`, `Active Except`, `Active For Some`, or `Inactive`) and the account IDs relevant to that scope. `accountIds` is omitted for `Active For Family` and `Inactive` (implicit: all/no accounts). For `Active For Some`, `accountIds` is capped at a configurable limit (default 10000) with a `truncated` flag indicating whether more accounts exist beyond the cap. For `Active Except`, `accountIds` (the excluded accounts) is always returned in full, uncapped. The restriction must be owned by the caller's master account. Employee-track (`isEmpTrack=T`) callers are not supported.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'getRestrictionScope',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/restrictions/user', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.getUserRestrictionsQuery,
    headers: GwModel.getUserRestrictionsHeaders,
    response: {
      200: 'UserRestrictionsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction IDs For A User',
      description:
        'Returns all restriction IDs for the given username. The username must be the master user, a sub-user, or a user with trading access under the master account. Returns 403 for both unauthorized and non-existent users to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getUserRestrictions',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/statements/available', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.listStatementsAvailableQuery,
    headers: GwModel.listStatementsAvailableHeaders,
    response: {
      200: 'GetAvailableStmtDatesResponse',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Reports'],
      summary: 'Fetch Available Daily, Monthly, And Annual Report Dates For An Account Id',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listStatementsAvailable',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/tax-documents/available', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.listTaxDocumentsAvailableQuery,
    headers: GwModel.listTaxDocumentsAvailableHeaders,
    response: {
      200: 'GetAvailableTaxFormsResponse',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Reports'],
      summary:
        'Fetch List Of Available Tax Reports/forms/documents For A Specified Account And Tax Year',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listTaxDocumentsAvailable',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/tax-vouchers/active-countries', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GwModel.getActiveCountryListHeaders,
    response: { 200: GwModel.getActiveCountryListResponse200, 500: 'ErrorResponse' },
    detail: {
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Active Country List',
      description:
        'Returns the list of active countries eligible for tax voucher requests, including applicable fees and currencies<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getActiveCountryList',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/tax-vouchers/dividends', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.fetchDividends_1Query,
    headers: GwModel.fetchDividends_1Headers,
    response: {
      200: GwModel.fetchDividends_1Response200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Fetch Dividend Details',
      description:
        'Retrieves dividend details for the given customer account, year, and country.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'fetchDividends_1',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/tax-vouchers/years', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GwModel.getYearsHeaders,
    response: { 200: GwModel.getYearsResponse200, 500: 'ErrorResponse' },
    detail: {
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Available Years',
      description:
        'Returns the list of tax years available for tax voucher requests<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getYears',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/tax-vouchers/:requestId/download', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GwModel.downloadFileParams,
    headers: GwModel.downloadFileHeaders,
    response: { 200: t.Void(), 401: 'ErrorResponse', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Download Tax Voucher File',
      description:
        'Downloads the tax voucher PDF file for the given tax voucher request ID.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'downloadFile',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/tax-vouchers/:requestId/state', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GwModel.getCurrentState_1Params,
    headers: GwModel.getCurrentState_1Headers,
    response: {
      200: 'TaxVoucherDTO',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Tax Voucher Request State',
      description:
        'Returns the current state of a tax voucher request by tax voucher request ID.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getCurrentState_1',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/trade-confirmations/available', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GwModel.listTradeConfirmationsAvailableQuery,
    headers: GwModel.listTradeConfirmationsAvailableHeaders,
    response: {
      200: 'GetAvailableTradeConfirmationDatesResponse',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Reports'],
      summary: 'Fetch List Of Available Trade Confirmation Dates, For A Specific Account Id',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listTradeConfirmationsAvailable',
      security: [{ oauth2Bearer: [] }],
    },
  })
  .get('/gw/api/v1/validations/usernames/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: GwModel.getValidationsUsernamesParams,
    response: {
      200: 'UserNameAvailableResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Management Utilities'],
      summary: 'Verify User Availability',
      description:
        'Verify whether user is valid and available<br><br>**Scope**: `accounts.read` OR `validations.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getValidationsUsernames',
      security: [{ oauth2Bearer: [] }],
    },
  })
