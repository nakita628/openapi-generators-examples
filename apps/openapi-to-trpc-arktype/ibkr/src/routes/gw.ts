import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountDetailsResponseSchema,
  AccountRestrictionsResponseSchema,
  AccountStatusBulkResponseSchema,
  AccountStatusRequestSchema,
  AccountStatusResponseSchema,
  AchInstructionSchema,
  AmRequestStatusResponseSchema,
  AsynchronousInstructionResponseSchema,
  AsynchronousInstructionSetResponseSchema,
  Au10TixDetailResponseSchema,
  BulkMultiStatusResponseSchema,
  CSVResponseSchema,
  CancelInstructionSchema,
  ComplexAssetTransferInstructionSchema,
  ComplexAssetTransferInstructionV2Schema,
  CountrySchema,
  CreateBrowserSessionResponseSchema,
  CreateSessionResponseSchema,
  DeleteBankInstructionSchema,
  DepositFundsInstructionSchema,
  DepositFundsPollingResponseSchema,
  DividendDTOSchema,
  DwacInstructionSchema,
  DwacInstructionV2Schema,
  EchoResponseSchema,
  EddaInstructionSchema,
  EnumerationResponseSchema,
  EnumerationTypeSchema,
  ExternalPositionTransferSchema,
  ExternalPositionTransferV2Schema,
  FileDetailsResponseSchema,
  FopInstructionSchema,
  FopInstructionV2Schema,
  FormFileResponseSchema,
  GetAvailableStmtDatesResponseSchema,
  GetAvailableTaxFormsResponseSchema,
  GetAvailableTradeConfirmationDatesResponseSchema,
  GetBrokerListResponseSchema,
  GetParticipatingListResponseSchema,
  GetStatementsResponseSchema,
  InstructionPollingResponseSchema,
  InstructionResponseSchema,
  InternalCashTransferInstructionSchema,
  InternalPositionTransferInstructionSchema,
  IsaTransferInstructionSchema,
  ListDetailsResponseSchema,
  LoginMessageRequestSchema,
  LoginMessageResponseSchema,
  MasterListIdsResponseSchema,
  MasterRestrictionsResponseSchema,
  OpenBankingInstructionSchema,
  PendingTasksResponseSchema,
  PredefinedDestinationInstructionSchema,
  QueryBankInstructionResponseSchema,
  QueryBankInstructionSchema,
  QueryIRAContributionsResponseSchema,
  QueryIRAContributionsSchema,
  QueryRecentInstructionResponseSchema,
  QueryRecentInstructionsSchema,
  QueryRecentRecurringEventResponseSchema,
  QueryRecentRecurringEventsSchema,
  QueryRecurringInstructionsResponseSchema,
  QueryRecurringInstructionsSchema,
  QueryWithdrawableAmountsResponseSchema,
  QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
  QueryWithdrawableCashEquityResponseSchema,
  QueryWithdrawableCashEquitySchema,
  QueryWithdrawableFundsSchema,
  RegistrationTasksResponseSchema,
  RequestDetailsRequestSchema,
  RequestDetailsResponseSchema,
  RequiredFormsRequestSchema,
  RequiredFormsResponseSchema,
  ResponseFileResponseSchema,
  RestrictionDetailsResponseSchema,
  RestrictionScopeResponseSchema,
  StatusResponseSchema,
  StmtRequestSchema,
  SynchronousInstructionResponseSchema,
  TaskActionResponseSchema,
  TaxFormRequestSchema,
  TaxFormResponseSchema,
  TaxVoucherDTOSchema,
  TaxVoucherJWTListWrapperSchema,
  TradeConfirmationRequestSchema,
  TradeConfirmationResponseSchema,
  TraditionalBankInstructionVerificationSchema,
  UserNameAvailableResponseSchema,
  UserRestrictionsResponseSchema,
  WithdrawFundsInstructionSchema,
  WithdrawalBankInstructionSchema,
} from '../components'

const t = initTRPC.create()

export const gwRouter = t.router({
  getGwApiV1Accounts: t.procedure
    .input(type({ 'accountId?': 'string', 'externalId?': 'string' }))
    .output(type(FileDetailsResponseSchema).or(ResponseFileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1Accounts: t.procedure.output(StatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchGwApiV1Accounts: t.procedure.output(StatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1AccountsDocuments: t.procedure.output(StatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGwApiV1AccountsAccountIdTasks: t.procedure
    .input(type({ accountId: 'string', 'type?': "'pending' | 'registration'" }))
    .output(type(RegistrationTasksResponseSchema).or(PendingTasksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1AccountsAccountIdTasks: t.procedure
    .input(type({ accountId: 'string' }))
    .output(type(TaskActionResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1AccountsAccountIdTasks: t.procedure
    .input(type({ accountId: 'string' }))
    .output(type(TaskActionResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BalancesQuery: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'QUERY_WITHDRAWABLE_CASH_EQUITY'",
        instruction: QueryWithdrawableCashEquitySchema,
      }),
    )
    .output(QueryWithdrawableCashEquityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructions: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType:
          "'ACH_INSTRUCTION' | 'OPEN_BANKING_INSTRUCTION' | 'WITHDRAWAL_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'DELETE_BANK_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'EDDA_INSTRUCTION'",
        instruction: type(
          type(
            type(
              type(
                type(
                  type(TraditionalBankInstructionVerificationSchema).or(AchInstructionSchema),
                ).or(OpenBankingInstructionSchema),
              ).or(WithdrawalBankInstructionSchema),
            ).or(DeleteBankInstructionSchema),
          ).or(PredefinedDestinationInstructionSchema),
        ).or(EddaInstructionSchema),
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructionsQuery: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType:
          "'QUERY_BANK_INSTRUCTION' | 'QUERY_RECENT_RECURRING_EVENTS' | 'QUERY_RECURRING_INSTRUCTIONS'",
        instruction: type(type(QueryBankInstructionSchema).or(QueryRecentRecurringEventsSchema)).or(
          QueryRecurringInstructionsSchema,
        ),
      }),
    )
    .output(
      type(type(QueryRecentRecurringEventResponseSchema).or(QueryBankInstructionResponseSchema)).or(
        QueryRecurringInstructionsResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1BankInstructionsBulk: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType:
          "'ACH_INSTRUCTION' | 'OPEN_BANKING_INSTRUCTION' | 'WITHDRAWAL_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'DELETE_BANK_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'EDDA_INSTRUCTION'",
        instructions: 'unknown[]',
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1EchoSignedJwt: t.procedure.output(EchoResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1ExternalAssetTransfers: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType:
          "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER' | 'ISA_TRANSFER'",
        instruction: type(
          type(
            type(type(FopInstructionSchema).or(DwacInstructionSchema)).or(
              ComplexAssetTransferInstructionSchema,
            ),
          ).or(ExternalPositionTransferSchema),
        ).or(IsaTransferInstructionSchema),
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalAssetTransfersBulk: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        instructions: 'unknown[]',
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfers: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'DEPOSIT' | 'WITHDRAWAL'",
        instruction: type(DepositFundsInstructionSchema).or(WithdrawFundsInstructionSchema),
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfersQuery: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'QUERY_WITHDRAWABLE_FUNDS' | 'QUERY_IRA_CONTRIBUTIONS'",
        instruction: type(QueryWithdrawableFundsSchema).or(QueryIRAContributionsSchema),
      }),
    )
    .output(
      type(QueryWithdrawableAmountsResponseSchema).or(
        QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1ExternalCashTransfersBulk: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'DEPOSIT' | 'WITHDRAWAL'",
        instructions: 'unknown[]',
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsCancel: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'CANCEL_INSTRUCTION'",
        instruction: CancelInstructionSchema,
      }),
    )
    .output(SynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsCancelBulk: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'CANCEL_INSTRUCTION'",
        instructions: 'unknown[]',
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InstructionsQuery: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'QUERY_RECENT_INSTRUCTIONS'",
        instruction: QueryRecentInstructionsSchema,
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalAssetTransfers: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'INTERNAL_POSITION_TRANSFER'",
        instruction: InternalPositionTransferInstructionSchema,
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalAssetTransfersBulk: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'INTERNAL_POSITION_TRANSFER'",
        instructions: 'unknown[]',
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalCashTransfers: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'INTERNAL_CASH_TRANSFER'",
        instruction: InternalCashTransferInstructionSchema,
      }),
    )
    .output(SynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1InternalCashTransfersBulk: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'INTERNAL_CASH_TRANSFER'",
        instructions: 'unknown[]',
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1Restrictions: t.procedure.output(CSVResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1RestrictionsVerify: t.procedure.output(CSVResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1SsoBrowserSessions: t.procedure
    .output(CreateBrowserSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1SsoSessions: t.procedure.output(CreateSessionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGwApiV1Statements: t.procedure
    .input(StmtRequestSchema)
    .output(GetStatementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TaxDocuments: t.procedure
    .input(TaxFormRequestSchema)
    .output(TaxFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TaxVouchers: t.procedure
    .input(TaxVoucherJWTListWrapperSchema)
    .output(type(TaxVoucherDTOSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV1TradeConfirmations: t.procedure
    .input(TradeConfirmationRequestSchema)
    .output(TradeConfirmationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV2ExternalAssetTransfers: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        instruction: type(
          type(type(FopInstructionV2Schema).or(DwacInstructionV2Schema)).or(
            ComplexAssetTransferInstructionV2Schema,
          ),
        ).or(ExternalPositionTransferV2Schema),
      }),
    )
    .output(AsynchronousInstructionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGwApiV2ExternalAssetTransfersBulk: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
        instructions: 'unknown[]',
      }),
    )
    .output(AsynchronousInstructionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdStatus: t.procedure
    .input(type({ accountId: 'string' }))
    .output(AccountStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1AccountsAccountIdStatus: t.procedure
    .input(type({ accountId: 'string' }))
    .output(AccountStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RequestsRequestIdStatus: t.procedure
    .input(
      type({
        requestId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: "'response' | 'update'",
      }),
    )
    .output(type(AmRequestStatusResponseSchema).or(StatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGwApiV1RequestsRequestIdStatus: t.procedure
    .input(
      type({
        requestId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AmRequestStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsLoginMessages: t.procedure
    .input(type({ loginMessageRequest: LoginMessageRequestSchema }))
    .output(LoginMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsStatus: t.procedure
    .input(type({ accountStatusRequest: AccountStatusRequestSchema }))
    .output(AccountStatusBulkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdDetails: t.procedure
    .input(type({ accountId: 'string' }))
    .output(AccountDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdKyc: t.procedure
    .input(type({ accountId: 'string' }))
    .output(Au10TixDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1AccountsAccountIdLoginMessages: t.procedure
    .input(type({ accountId: 'string', 'type?': 'string' }))
    .output(LoginMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ClientInstructionsClientInstructionId: t.procedure
    .input(
      type({
        'client-id': 'string',
        clientInstructionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(
        type(
          type(type(InstructionPollingResponseSchema).or(InstructionResponseSchema)).or(
            QueryRecentInstructionResponseSchema,
          ),
        ).or(DepositFundsPollingResponseSchema),
      ).or(QueryIRAContributionsResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1EchoHttps: t.procedure.output(EchoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGwApiV1EnumerationsComplexAssetTransfer: t.procedure
    .input(type({ 'client-id': 'string', instructionType: 'string' }))
    .output(GetBrokerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1EnumerationsEnumerationType: t.procedure
    .input(
      type({
        enumeration: EnumerationTypeSchema,
        'currency?': 'string',
        'ibEntity?': 'string',
        'mdStatusNonPro?': 'string',
        'form-number?': 'string',
        'language?':
          "'en' | 'ar' | 'de' | 'es' | 'fr' | 'he' | 'hu' | 'it' | 'ja' | 'nl' | 'pt' | 'ru' | 'zh_CN' | 'zh_TW'",
        'accountId?': 'string',
        'userName?': 'string',
        'type?': 'string',
        'citizenship?': 'string[]',
      }),
    )
    .output(EnumerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1Forms: t.procedure
    .input(
      type({
        'formNo?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'getDocs?': 'string',
        'fromDate?': 'string',
        'toDate?': 'string',
        'language?': 'string',
        'projection?': "'PAYLOAD' | 'DOCS' | 'NONE'",
      }),
    )
    .output(FormFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1FormsRequiredForms: t.procedure
    .input(type({ requiredFormsRequest: RequiredFormsRequestSchema }))
    .output(RequiredFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1InstructionSetsInstructionSetId: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionSetId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BulkMultiStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1InstructionsInstructionId: t.procedure
    .input(
      type({
        'client-id': 'string',
        instructionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(
        type(
          type(type(InstructionPollingResponseSchema).or(InstructionResponseSchema)).or(
            QueryRecentInstructionResponseSchema,
          ),
        ).or(DepositFundsPollingResponseSchema),
      ).or(QueryIRAContributionsResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ParticipatingBanks: t.procedure
    .input(type({ 'client-id': 'string', type: 'string' }))
    .output(GetParticipatingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1Requests: t.procedure
    .input(type({ requestDetails: RequestDetailsRequestSchema }))
    .output(RequestDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsAccount: t.procedure
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        accountId: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': 'string',
      }),
    )
    .output(AccountRestrictionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsIds: t.procedure
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': 'string',
      }),
    )
    .output(MasterRestrictionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsList: t.procedure
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        listId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'isEmpTrack?': 'string',
      }),
    )
    .output(ListDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsListsIds: t.procedure
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': 'string',
      }),
    )
    .output(MasterListIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsRestriction: t.procedure
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        restrictionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'isEmpTrack?': 'string',
      }),
    )
    .output(RestrictionDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsRestrictionScope: t.procedure
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        restrictionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'isEmpTrack?': 'string',
      }),
    )
    .output(RestrictionScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1RestrictionsUser: t.procedure
    .input(
      type({
        masterUserName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        userName: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'isEmpTrack?': 'string',
      }),
    )
    .output(UserRestrictionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1StatementsAvailable: t.procedure
    .input(type({ accountId: 'string' }))
    .output(GetAvailableStmtDatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxDocumentsAvailable: t.procedure
    .input(type({ accountId: 'string', year: 'string' }))
    .output(GetAvailableTaxFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersActiveCountries: t.procedure
    .output(type(CountrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersDividends: t.procedure
    .input(type({ custAcctId: 'string', year: 'string', countryCode: 'string' }))
    .output(type(DividendDTOSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersYears: t.procedure
    .output(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersRequestIdDownload: t.procedure
    .input(type({ requestPublicId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TaxVouchersRequestIdState: t.procedure
    .input(type({ requestPublicId: 'string' }))
    .output(TaxVoucherDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1TradeConfirmationsAvailable: t.procedure
    .input(type({ accountId: 'string' }))
    .output(GetAvailableTradeConfirmationDatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGwApiV1ValidationsUsernamesUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(UserNameAvailableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
