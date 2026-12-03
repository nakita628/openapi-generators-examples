import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountDetailsResponseSchema,
  AccountRestrictionsResponseSchema,
  AccountStatusBulkResponseSchema,
  AccountStatusResponseSchema,
  AchInstructionSchema,
  AmRequestStatusResponseSchema,
  AsynchronousInstructionResponseSchema,
  AsynchronousInstructionSetResponseSchema,
  Au10TixDetailResponseSchema,
  BulkMultiStatusResponseSchema,
  BusinessRejectResponseSchema,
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
  ErrorResponseSchema,
  ExternalPositionTransferSchema,
  ExternalPositionTransferV2Schema,
  FileDetailsResponseSchema,
  FopInstructionSchema,
  FopInstructionV2Schema,
  ForbiddenInstructionResponseSchema,
  FormFileResponseSchema,
  GetAvailableStmtDatesResponseSchema,
  GetAvailableTaxFormsResponseSchema,
  GetAvailableTradeConfirmationDatesResponseSchema,
  GetBrokerListResponseSchema,
  GetParticipatingListResponseSchema,
  GetStatementsResponseSchema,
  InstructionPollingResponseSchema,
  InstructionResponseSchema,
  InsufficientScopeResponseSchema,
  InternalCashTransferInstructionSchema,
  InternalPositionTransferInstructionSchema,
  InternalServerErrorResponseSchema,
  InvalidAccessTokenResponseSchema,
  IsaTransferInstructionSchema,
  ListDetailsResponseSchema,
  LoginMessageResponseSchema,
  MasterListIdsResponseSchema,
  MasterRestrictionsResponseSchema,
  MissingRequiredParameterResponseSchema,
  NoSuchInstructionResponseSchema,
  NoSuchInstructionSetResponseSchema,
  OpenBankingInstructionSchema,
  PendingTasksResponseSchema,
  PredefinedDestinationInstructionSchema,
  ProblemDetailResponseSchema,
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
  RequestDetailsResponseSchema,
  RequestInfoResponseSchema,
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
  TradeConfirmationRequestSchema,
  TradeConfirmationResponseSchema,
  TraditionalBankInstructionVerificationSchema,
  UnauthorizedAccessResponseSchema,
  UserNameAvailableResponseSchema,
  UserRestrictionsResponseSchema,
  WithdrawFundsInstructionSchema,
  WithdrawalBankInstructionSchema,
  BadRequestResponse,
  CSVResultResponse,
  ForbiddenResponse,
  InternalErrorResponse,
  UnauthorizedResponse,
} from '../components'

export const gwHandler = new Hono()
  .get(
    '/gw/api/v1/accounts',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Retrieve Processed Application',
      description:
        'Retrieve the application request and IBKR response data based on IBKR accountId or externalId. Only available for accounts that originate via API<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listAccounts',
      responses: {
        '200': {
          description:
            'Retrieve the application request and IBKR response data based on IBKR accountId or externalId. Only available for accounts that originate via API',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([FileDetailsResponseSchema, ResponseFileResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          externalId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/accounts',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Create Account',
      description:
        'Submit account application. This will create brokerage account for the end user.<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createAccounts',
      responses: {
        '200': {
          description:
            'Submit account application. This will create brokerage account for the end user.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
            },
          },
        },
        '202': {
          description:
            'Submit account application. This will initiate creation of brokerage account for the end user.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestInfoResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '422': {
          description:
            'Request was rejected by the system due to a business rule or validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Update Account',
      description:
        'Update information for an existing accountId<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'updateAccounts',
      responses: {
        '200': {
          description: 'Update information for an existing accountId',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
            },
          },
        },
        '202': {
          description: 'Initiate update information for an existing accountId.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestInfoResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '422': {
          description:
            'Request was rejected by the system due to a business rule or validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/accounts/documents',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Submit General Agreements And Disclosures',
      description:
        'Provides mechanism to submit Agreements and Disclosures to IBKR once a day instead of with each application. We store these documents on the servers and will use them for new application requests submitted that day.<ul><li>Documents will need to be submitted once a day (before the Applications are submitted). PDFs will be displayed and submitted as is- no changes/edits will be made to the actual PDF files.</li><li>This end-point will not process any Tax Form Documents. Tax Form document should be submitted with every application</li><li>If submitted in the morning, you only need to include the Tax Form attachment for each applicant. Otherwise, you will need to include PDFs with each application (Create Account).</li></ul><br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createAccountsDocuments',
      responses: {
        '200': {
          description: 'Submit standard agreements and disclosures',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '422': {
          description:
            'Request was rejected by the system due to a business rule or validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/tasks',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Get Registration Tasks',
      description:
        'Query registration tasks assigned to account and pending tasks that are required for account approval<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsTasks',
      responses: {
        '200': {
          description:
            'Query registration tasks assigned to account and pending tasks that are required for account approval',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([RegistrationTasksResponseSchema, PendingTasksResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['pending', 'registration']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('registration')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/accounts/:accountId/tasks',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Assign Tasks',
      description:
        'Task can be assigned from this api<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createAccountsTasks',
      responses: {
        '200': {
          description: 'Task can be assigned from this api',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaskActionResponseSchema))),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/tasks',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Update Tasks Status',
      description:
        'Task status can be updated from this api<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'updateAccountsTasks',
      responses: {
        '200': {
          description: 'Task status can be updated from this api',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaskActionResponseSchema))),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/balances/query',
    describeRoute({
      tags: ['Third Parties Cash Balances'],
      summary: 'View Cash Balances',
      description:
        'View available cash for withdrawal and account equity value by accountId<br><br>**Scope**: `balances.read`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createBalancesQuery',
      responses: {
        '201': {
          description: 'Instruction successfully created and processed synchronously',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([QueryWithdrawableCashEquityResponseSchema]),
                ),
              ),
              examples: {
                'Query Withdrawable Cash Equity Response': {
                  value: {
                    status: 201,
                    instructionSetId: 17791,
                    instructionResult: {
                      accountId: 'U46377',
                      currency: 'USD',
                      withdrawableCashAmount: 250000,
                      availableEquityValue: 121538.65,
                      ibReferenceId: 0,
                      clientInstructionId: 7013230,
                      instructionType: 'QUERY_WITHDRAWABLE_CASH_EQUITY',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43133309,
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'accountId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 2445,
                    instructionResult: {
                      clientInstructionId: 12000610,
                      instructionType: 'QUERY_WITHDRAWABLE_CASH_EQUITY',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092429,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 2616,
                    instructionResult: {
                      clientInstructionId: 7008155,
                      instructionType: 'QUERY_WITHDRAWABLE_CASH_EQUITY',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092592,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U463756 does not exist',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
          instruction: Schema.Union([QueryWithdrawableCashEquitySchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Manage Bank Instructions',
      description:
        "Create or delete bank instructions by accountId. ACH, Open Banking, Withdrawal (against an existing Open Banking deposit), Traditional Bank Instruction Verification, Predefined Destination, and eDDA are supported for 'Create'.<br><br>**Scope**: `bank-instructions.write`<br>**Security Policy**: `Signed JWT`",
      operationId: 'createBankInstructions',
      responses: {
        '202': {
          description: 'Accepts request to create a new instruction asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema)),
              examples: {
                'ACH Instruction': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 80009,
                      instructionType: 'ACH_INSTRUCTION',
                      instructionStatus: 'PENDING',
                      instructionId: 43092478,
                    },
                    instructionSetId: 2487,
                    status: 202,
                  },
                },
                'Traditional Bank Instruction Verification': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 7008152,
                      instructionType: 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
                      instructionStatus: 'PENDING',
                      instructionId: 43092590,
                    },
                    instructionSetId: 2614,
                    status: 202,
                  },
                },
                'Delete Bank Instruction': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 80009,
                      instructionType: 'DELETE_BANK_INSTRUCTION',
                      instructionStatus: 'PENDING',
                      instructionId: 43092478,
                    },
                    instructionSetId: 2487,
                    status: 202,
                  },
                },
                'Predefined Destination Instruction': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 7008152,
                      instructionType: 'PREDEFINED_DESTINATION_INSTRUCTION',
                      instructionStatus: 'PENDING',
                      instructionId: 43092590,
                    },
                    instructionSetId: 2614,
                    status: 202,
                  },
                },
                'eDDA Instruction': {
                  value: {
                    status: 202,
                    instructionSetId: 6401,
                    instructionResult: {
                      clientInstructionId: 7012743,
                      instructionType: 'EDDA_INSTRUCTION',
                      instructionStatus: 'PENDING',
                      instructionId: 43098698,
                    },
                  },
                },
                'Open Banking Instruction': {
                  value: {
                    status: 202,
                    instructionSetId: 910137,
                    instructionResult: {
                      clientInstructionId: 11111318,
                      instructionType: 'OPEN_BANKING_INSTRUCTION',
                      instructionStatus: 'PENDING',
                      instructionId: 703854682,
                      details: {
                        serviceProvider: 'PLAID',
                        providerResponse: {
                          hostedlinkUrl:
                            'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss',
                          linkToken: 'link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff',
                        },
                      },
                    },
                  },
                },
                'Withdrawal Instruction': {
                  value: {
                    status: 202,
                    instructionSetId: 929604,
                    instructionResult: {
                      clientInstructionId: 11111445,
                      instructionType: 'WITHDRAWAL_INSTRUCTION',
                      instructionStatus: 'PENDING',
                      instructionId: 704094343,
                      details: {
                        bankInstructionName: 'Starling - LVP',
                        type: 'CREDIT',
                        currency: 'GBP',
                        bankRoutingNumber: 'MONZGB2LXXX',
                        bankAccountNumber: '*****1111',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'accountId', description: 'Missing required parameter' },
                      { field: 'bankInstructionCode', description: 'Missing required parameter' },
                      { field: 'achType', description: 'Missing required parameter' },
                      { field: 'bankInstructionName', description: 'Missing required parameter' },
                      { field: 'clientAccountInfo', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 2603,
                    instructionResult: {
                      clientInstructionId: 80140,
                      instructionType: 'ACH_INSTRUCTION',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092579,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 2602,
                    instructionResult: {
                      clientInstructionId: 80139,
                      instructionType: 'ACH_INSTRUCTION',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092578,
                      error: {
                        errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                        errorMessage: 'Account U223454 not related to counterparty qatester',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'ACH_INSTRUCTION',
            'OPEN_BANKING_INSTRUCTION',
            'WITHDRAWAL_INSTRUCTION',
            'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
            'DELETE_BANK_INSTRUCTION',
            'PREDEFINED_DESTINATION_INSTRUCTION',
            'EDDA_INSTRUCTION',
          ]),
          instruction: Schema.Union([
            TraditionalBankInstructionVerificationSchema,
            AchInstructionSchema,
            OpenBankingInstructionSchema,
            WithdrawalBankInstructionSchema,
            DeleteBankInstructionSchema,
            PredefinedDestinationInstructionSchema,
            EddaInstructionSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions/query',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'View Bank Instructions',
      description:
        'View active bank instructions for an accountId.<br><br>**Scope**: `bank-instructions.read`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createBankInstructionsQuery',
      responses: {
        '201': {
          description: 'Instruction successfully created and processed synchronously',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    QueryRecentRecurringEventResponseSchema,
                    QueryBankInstructionResponseSchema,
                    QueryRecurringInstructionsResponseSchema,
                  ]),
                ),
              ),
              examples: {
                'Query Bank Instruction - WIRE': {
                  value: {
                    instructionResult: {
                      accountId: 'U46377',
                      bankInstructionMethod: 'WIRE',
                      bankInstructionDetails: [
                        {
                          instructionName: 'testCitadele',
                          type: 'FOREIGN_BANK',
                          currency: 'USD',
                          instructionStatus: 'REJECTED',
                          bankRoutingNumber: '000127591',
                          bankAccountNumber: '*****7042',
                        },
                        {
                          instructionName: 'testChase1',
                          type: 'LOCAL_BANK',
                          currency: 'USD',
                          instructionStatus: 'PROCESSED',
                          bankRoutingNumber: '021100361',
                          bankAccountNumber: '*****9869',
                        },
                        {
                          instructionName: 'testee',
                          type: 'FOREIGN_BANK',
                          currency: 'USD',
                          instructionStatus: 'PROCESSED',
                          bankRoutingNumber: '021112361',
                          bankAccountNumber: '*****9889',
                        },
                        {
                          instructionName: 'test multiple',
                          type: 'FOREIGN_BANK',
                          currency: 'CHF',
                          instructionStatus: 'PROCESSED',
                          bankRoutingNumber: '021100361',
                          bankAccountNumber: '*****2531',
                        },
                        {
                          instructionName: 'farawayBroker',
                          type: 'FOREIGN_BROKER',
                          currency: 'CHF',
                          instructionStatus: 'REJECTED',
                          bankRoutingNumber: '021100361',
                          bankAccountNumber: '*****1234',
                        },
                      ],
                      ibReferenceId: 0,
                      clientInstructionId: 12001819,
                      instructionType: 'QUERY_BANK_INSTRUCTION',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43094187,
                    },
                    instructionSetId: 3771,
                    status: 201,
                  },
                },
                'Query Bank Instruction - ACH': {
                  value: {
                    instructionResult: {
                      accountId: 'U46377',
                      bankInstructionMethod: 'ACH',
                      bankInstructionDetails: [
                        {
                          instructionName: 'testCitadele',
                          type: 'FOREIGN_BANK',
                          currency: 'USD',
                          instructionStatus: 'REJECTED',
                          bankRoutingNumber: '000127591',
                          bankAccountNumber: '*****7042',
                        },
                        {
                          instructionName: 'testChase1',
                          type: 'LOCAL_BANK',
                          currency: 'USD',
                          instructionStatus: 'PROCESSED',
                          bankRoutingNumber: '021100361',
                          bankAccountNumber: '*****9869',
                        },
                        {
                          instructionName: 'testee',
                          type: 'FOREIGN_BANK',
                          currency: 'USD',
                          instructionStatus: 'PROCESSED',
                          bankRoutingNumber: '021112361',
                          bankAccountNumber: '*****9889',
                        },
                        {
                          instructionName: 'test multiple',
                          type: 'FOREIGN_BANK',
                          currency: 'CHF',
                          instructionStatus: 'PROCESSED',
                          bankRoutingNumber: '021100361',
                          bankAccountNumber: '*****2531',
                        },
                        {
                          instructionName: 'farawayBroker',
                          type: 'FOREIGN_BROKER',
                          currency: 'CHF',
                          instructionStatus: 'REJECTED',
                          bankRoutingNumber: '021100361',
                          bankAccountNumber: '*****1234',
                        },
                      ],
                      ibReferenceId: 0,
                      clientInstructionId: 12001819,
                      instructionType: 'QUERY_BANK_INSTRUCTION',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43094187,
                    },
                    instructionSetId: 3771,
                    status: 201,
                  },
                },
                'Query Recent Recurring Events': {
                  value: {
                    status: 201,
                    instructionSetId: 14132,
                    instructionResult: {
                      recurringInstructionName: 'test',
                      recurringTransactionType: 'DEPOSIT',
                      recurringTransactionStatus: 'NOTACTIVATED',
                      amount: 1,
                      currency: 'CNH',
                      method: '206603051',
                      transactionHistory: {
                        maxNumberOfTransactions: 100,
                        result: [
                          { ibRequestId: 206586288, status: 'ACKNOWLEDGED' },
                          { ibRequestId: 206582418, status: 'CANCELED' },
                        ],
                      },
                      ibReferenceId: 0,
                      clientInstructionId: 12007909,
                      instructionType: 'QUERY_RECENT_RECURRING_EVENTS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43104464,
                    },
                  },
                },
                'Query Recurring Instructions - using Account ID': {
                  value: {
                    status: 201,
                    instructionSetId: 14258,
                    instructionResult: {
                      accountId: 'U399192',
                      recurringInstructions: [
                        {
                          requestId: 206611807,
                          bankInstructionName: 'Recurring Test- cpereira',
                          transactionType: 'DEPOSIT',
                          bankInstructionMethod: 'ACH',
                          amount: 1,
                          currency: 'USD',
                          frequency: 'MONTHLY',
                          startDate: '2024-06-12',
                          endDate: '2024-12-12',
                        },
                      ],
                      ibReferenceId: 0,
                      clientInstructionId: 12008027,
                      instructionType: 'QUERY_RECENT_INSTRUCTIONS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43104628,
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'ibReferenceId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 2445,
                    instructionResult: {
                      clientInstructionId: 12000610,
                      instructionType: 'QUERY_RECENT_RECURRING_EVENTS',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092429,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 2616,
                    instructionResult: {
                      clientInstructionId: 7008155,
                      instructionType: 'QUERY_RECENT_RECURRING_EVENTS',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092592,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U463756 does not exist',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'QUERY_BANK_INSTRUCTION',
            'QUERY_RECENT_RECURRING_EVENTS',
            'QUERY_RECURRING_INSTRUCTIONS',
          ]),
          instruction: Schema.Union([
            QueryBankInstructionSchema,
            QueryRecentRecurringEventsSchema,
            QueryRecurringInstructionsSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/bank-instructions:bulk',
    describeRoute({
      tags: ['Account Management Banking'],
      summary:
        'Creates Multiple Banking Instructions(ach, Open-banking, Withdrawal, Delete, Traditional-bank-instruction-verification, Predefined-destination-instruction, Edda)',
      description: '<br>**Scope**: `bank-instructions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkBankInstructions',
      responses: {
        '202': {
          description: 'Accepts all instructions in Bulk request to create them asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema)),
              examples: {
                'Delete Instruction': {
                  value: {
                    status: 202,
                    instructionSetId: 1522,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 1522,
                        instructionResult: {
                          clientInstructionId: 12003410,
                          instructionType: 'DELETE_BANK_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 11132283,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1522,
                        instructionResult: {
                          clientInstructionId: 12003411,
                          instructionType: 'DELETE_BANK_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 11132284,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1522,
                        instructionResult: {
                          clientInstructionId: 12003412,
                          instructionType: 'DELETE_BANK_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 11132285,
                        },
                      },
                    ],
                  },
                },
                'ACH Instruction': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4505,
                        instructionResult: {
                          clientInstructionId: 7011149,
                          instructionType: 'ACH_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096799,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4505,
                        instructionResult: {
                          clientInstructionId: 7011150,
                          instructionType: 'ACH_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096800,
                        },
                      },
                    ],
                    instructionSetId: 4505,
                    status: 202,
                  },
                },
                'Traditional Bank Instruction Verification': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4505,
                        instructionResult: {
                          clientInstructionId: 7011149,
                          instructionType: 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096799,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4505,
                        instructionResult: {
                          clientInstructionId: 7011150,
                          instructionType: 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096800,
                        },
                      },
                    ],
                    instructionSetId: 4505,
                    status: 202,
                  },
                },
                'Predefined Destination Instruction': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4512,
                        instructionResult: {
                          clientInstructionId: 7011169,
                          instructionType: 'PREDEFINED_DESTINATION_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096811,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4512,
                        instructionResult: {
                          clientInstructionId: 7011170,
                          instructionType: 'PREDEFINED_DESTINATION_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096812,
                        },
                      },
                    ],
                    instructionSetId: 4512,
                    status: 202,
                  },
                },
                'eDDA Instruction': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4512,
                        instructionResult: {
                          clientInstructionId: 7011169,
                          instructionType: 'EDDA_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096811,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4512,
                        instructionResult: {
                          clientInstructionId: 7011170,
                          instructionType: 'EDDA_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096812,
                        },
                      },
                    ],
                    instructionSetId: 4512,
                    status: 202,
                  },
                },
                'Open Banking Instruction': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 924413,
                        instructionResult: {
                          clientInstructionId: 11111318,
                          instructionType: 'OPEN_BANKING_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 703854682,
                          details: {
                            serviceProvider: 'PLAID',
                            providerResponse: {
                              hostedlinkUrl:
                                'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss',
                              linkToken: 'link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff',
                            },
                          },
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 924413,
                        instructionResult: {
                          clientInstructionId: 11111319,
                          instructionType: 'OPEN_BANKING_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 703854683,
                          details: {
                            serviceProvider: 'PLAID',
                            providerResponse: {
                              hostedlinkUrl:
                                'https://secure.plaid.com/hl/ns91q2p54p03pp0374osqp52orqq2s14tt',
                              linkToken: 'link-sandbox-56d7c09c-58cc-5829-bdff-c07bbe6f69gg',
                            },
                          },
                        },
                      },
                    ],
                    instructionSetId: 924413,
                    status: 202,
                  },
                },
                'Withdrawal Instruction': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 929604,
                        instructionResult: {
                          clientInstructionId: 11111445,
                          instructionType: 'WITHDRAWAL_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 704094343,
                          details: {
                            bankInstructionName: 'Starling - LVP',
                            type: 'CREDIT',
                            currency: 'GBP',
                            bankRoutingNumber: 'MONZGB2LXXX',
                            bankAccountNumber: '*****1111',
                          },
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 929604,
                        instructionResult: {
                          clientInstructionId: 11111446,
                          instructionType: 'WITHDRAWAL_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 704094344,
                          details: {
                            bankInstructionName: 'BBVA - Banca Perso(1111) - SEPA',
                            type: 'CREDIT',
                            currency: 'EUR',
                            bankRoutingNumber: 'BBVAESMMXXX',
                            bankAccountNumber: '*****1111',
                          },
                        },
                      },
                    ],
                    instructionSetId: 929604,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '207': {
          description:
            'Some or all instructions are rejected, some (if any) are accepted for asynchronous creation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema)),
              examples: {
                'Delete Instruction': {
                  value: {
                    status: 207,
                    instructionSetId: 1523,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 1523,
                        instructionResult: {
                          clientInstructionId: 12003414,
                          instructionType: 'DELETE_BANK_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 11132286,
                        },
                      },
                      {
                        type: '/simple',
                        title: 'Business Error',
                        status: 422,
                        instructionSetId: 1523,
                        instructionResult: {
                          clientInstructionId: 12003415,
                          instructionType: 'DELETE_BANK_INSTRUCTION',
                          instructionStatus: 'REJECTED',
                          instructionId: 11132287,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U463737 not related to counterparty qatester',
                          },
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1523,
                        instructionResult: {
                          clientInstructionId: 12003416,
                          instructionType: 'DELETE_BANK_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 11132288,
                        },
                      },
                    ],
                  },
                },
                'ACH Instruction': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4506,
                        instructionResult: {
                          clientInstructionId: 7011152,
                          instructionType: 'ACH_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096801,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4506,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011153,
                          instructionType: 'ACH_INSTRUCTION',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096802,
                          error: {
                            errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                            errorMessage: 'Account U1317717 does not exist',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4506,
                    status: 207,
                  },
                },
                'Traditional Bank Instruction Verification': {
                  value: {
                    instructionResults: [
                      {
                        status: 422,
                        instructionSetId: 4511,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011166,
                          instructionType: 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096809,
                          error: {
                            errorCode: 'ERROR_INSTRUCTION_NOT_IN_PENDING_VERIFICATION_STATE',
                            errorMessage:
                              'ACH instruction with id 43086786 is not pending for traditional verification',
                          },
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4511,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011167,
                          instructionType: 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096810,
                          error: {
                            errorCode: 'ERROR_INSTRUCTION_NOT_IN_PENDING_VERIFICATION_STATE',
                            errorMessage:
                              'ACH instruction with id 43086786 is not pending for traditional verification',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4511,
                    status: 207,
                  },
                },
                'Predefined Destination Instruction': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4513,
                        instructionResult: {
                          clientInstructionId: 7011172,
                          instructionType: 'PREDEFINED_DESTINATION_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096813,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4513,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011173,
                          instructionType: 'PREDEFINED_DESTINATION_INSTRUCTION',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096814,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U3991292 not related to counterparty qatester',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4513,
                    status: 207,
                  },
                },
                'eDDA Instruction': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4513,
                        instructionResult: {
                          clientInstructionId: 7011172,
                          instructionType: 'EDDA_INSTRUCTION',
                          instructionStatus: 'PENDING',
                          instructionId: 43096813,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4513,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011173,
                          instructionType: 'EDDA_INSTRUCTION',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096814,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U3991292 not related to counterparty qatester',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4513,
                    status: 207,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Returns a Problem detail instance representing a bad request. Returned even if only one instruction in the bulk upload has syntactical errors.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'accountId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'ACH_INSTRUCTION',
            'OPEN_BANKING_INSTRUCTION',
            'WITHDRAWAL_INSTRUCTION',
            'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
            'DELETE_BANK_INSTRUCTION',
            'PREDEFINED_DESTINATION_INSTRUCTION',
            'EDDA_INSTRUCTION',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/echo/signed-jwt',
    describeRoute({
      tags: ['Utilities Echo'],
      summary: 'Echo A Request With Signed JWT Security Policy Back After Validation.',
      description: '<br>**Scope**: `echo.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createEchoSignedJwt',
      responses: {
        '200': {
          description: 'Returns a JSON object containing the request parameters.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EchoResponseSchema)) },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-asset-transfers',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Externally (ACATS, ATON, FOP, DWAC, Complex Asset Transfer)',
      description:
        'Initiate request to submit external position transfer. Methods- ACATS, ATON, Basic FOP, FOP, DWAC. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers/<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createExternalAssetTransfers',
      responses: {
        '202': {
          description: 'Accepts request to create a new instruction asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema)),
              examples: {
                FOP: {
                  value: {
                    instructionResult: {
                      clientInstructionId: 1013031,
                      instructionType: 'FOP',
                      instructionStatus: 'PENDING',
                      instructionId: 43091814,
                    },
                    instructionSetId: 1703,
                    status: 202,
                  },
                },
                DWAC: {
                  value: {
                    instructionResult: {
                      clientInstructionId: 1013031,
                      instructionType: 'DWAC',
                      instructionStatus: 'PENDING',
                      instructionId: 43091814,
                    },
                    instructionSetId: 1703,
                    status: 202,
                  },
                },
                'Complex Asset Transfer': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 80188,
                      instructionType: 'COMPLEX_ASSET_TRANSFER',
                      instructionStatus: 'PENDING',
                      instructionId: 43093833,
                    },
                    instructionSetId: 3549,
                    status: 202,
                  },
                },
                'External Position Transfer': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 7008998,
                      instructionType: 'EXTERNAL_POSITION_TRANSFER',
                      instructionStatus: 'PENDING',
                      instructionId: 43094000,
                    },
                    instructionSetId: 3700,
                    status: 202,
                  },
                },
                'ISA Transfer': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 7013070,
                      instructionType: 'ISA_TRANSFER',
                      instructionStatus: 'PENDING',
                      instructionId: 43094100,
                    },
                    instructionSetId: 3701,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'assetType', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 2615,
                    instructionResult: {
                      clientInstructionId: 2611,
                      instructionType: 'FOP',
                      instructionStatus: 'REJECTED',
                      instructionId: 12000763,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 2616,
                    instructionResult: {
                      clientInstructionId: 7008155,
                      instructionType: 'FOP',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092592,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U1969557 does not exist',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
            'ISA_TRANSFER',
          ]),
          instruction: Schema.Union([
            FopInstructionSchema,
            DwacInstructionSchema,
            ComplexAssetTransferInstructionSchema,
            ExternalPositionTransferSchema,
            IsaTransferInstructionSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-asset-transfers:bulk',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Asset Transfers (Fop, DWAC And Complex Asset Transfer)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkExternalAssetTransfers',
      responses: {
        '202': {
          description: 'Accepts all instructions in Bulk request to create them asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema)),
              examples: {
                FOP: {
                  value: {
                    status: 202,
                    instructionSetId: 1526,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 1526,
                        instructionResult: {
                          clientInstructionId: 12003434,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132295,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1526,
                        instructionResult: {
                          clientInstructionId: 12003435,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132296,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1526,
                        instructionResult: {
                          clientInstructionId: 12003436,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132297,
                        },
                      },
                    ],
                  },
                },
                DWAC: {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4498,
                        instructionResult: {
                          clientInstructionId: 7011115,
                          instructionType: 'DWAC',
                          instructionStatus: 'PENDING',
                          instructionId: 43096780,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4498,
                        instructionResult: {
                          clientInstructionId: 7011116,
                          instructionType: 'DWAC',
                          instructionStatus: 'PENDING',
                          instructionId: 43096781,
                        },
                      },
                    ],
                    instructionSetId: 4498,
                    status: 202,
                  },
                },
                'External Position Transfer': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4500,
                        instructionResult: {
                          clientInstructionId: 7011122,
                          instructionType: 'EXTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096785,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4500,
                        instructionResult: {
                          clientInstructionId: 7011123,
                          instructionType: 'EXTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096786,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4500,
                        instructionResult: {
                          clientInstructionId: 7011124,
                          instructionType: 'EXTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096787,
                        },
                      },
                    ],
                    instructionSetId: 4500,
                    status: 202,
                  },
                },
                'Complex Asset Transfer': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4502,
                        instructionResult: {
                          clientInstructionId: 7011138,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096791,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4502,
                        instructionResult: {
                          clientInstructionId: 7011139,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096792,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4502,
                        instructionResult: {
                          clientInstructionId: 7011140,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096793,
                        },
                      },
                    ],
                    instructionSetId: 4502,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '207': {
          description:
            'Some or all instructions are rejected, some (if any) are accepted for asynchronous creation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema)),
              examples: {
                FOP: {
                  value: {
                    status: 207,
                    instructionSetId: 1527,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 1527,
                        instructionResult: {
                          clientInstructionId: 12003438,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132298,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1527,
                        instructionResult: {
                          clientInstructionId: 12003439,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132299,
                        },
                      },
                      {
                        type: '/simple',
                        title: 'Business Error',
                        status: 422,
                        instructionSetId: 1527,
                        instructionResult: {
                          clientInstructionId: 12003440,
                          instructionType: 'FOP',
                          instructionStatus: 'REJECTED',
                          instructionId: 11132300,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U463773 not related to counterparty qatester',
                          },
                        },
                      },
                    ],
                  },
                },
                DWAC: {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4499,
                        instructionResult: {
                          clientInstructionId: 7011118,
                          instructionType: 'DWAC',
                          instructionStatus: 'PENDING',
                          instructionId: 43096782,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4499,
                        instructionResult: {
                          clientInstructionId: 7011119,
                          instructionType: 'DWAC',
                          instructionStatus: 'PENDING',
                          instructionId: 43096783,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4499,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011120,
                          instructionType: 'DWAC',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096784,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U463773 not related to counterparty qatester',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4499,
                    status: 207,
                  },
                },
                'External Position Transfer': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4501,
                        instructionResult: {
                          clientInstructionId: 7011126,
                          instructionType: 'EXTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096788,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4501,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011127,
                          instructionType: 'EXTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096789,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U463773 not related to counterparty qatester',
                          },
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4501,
                        instructionResult: {
                          clientInstructionId: 7011128,
                          instructionType: 'EXTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096790,
                        },
                      },
                    ],
                    instructionSetId: 4501,
                    status: 207,
                  },
                },
                'Complex Asset Transfer': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4503,
                        instructionResult: {
                          clientInstructionId: 7011142,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096794,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4503,
                        instructionResult: {
                          clientInstructionId: 7011143,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096795,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4503,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011144,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096796,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U3991292 not related to counterparty qatester',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4503,
                    status: 207,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Returns a Problem detail instance representing a bad request. Returned even if only one instruction in the bulk upload has syntactical errors.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'accountId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Transfer Cash Externally',
      description:
        'Initiate request to deposit or withdrawal between IBKR account and bank account. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createExternalCashTransfers',
      responses: {
        '202': {
          description: 'Accepts request to create a new instruction asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema)),
              examples: {
                'Deposit Funds': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 7008143,
                      instructionType: 'DEPOSIT',
                      instructionStatus: 'PENDING',
                      instructionId: 43092468,
                    },
                    instructionSetId: 2480,
                    status: 202,
                  },
                },
                'Deposit Funds - Open Banking': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 7013051,
                      instructionType: 'DEPOSIT',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43092469,
                      depositDetails: {
                        currency: 'EUR',
                        amount: 100,
                        openBanking: {
                          serviceProvider: 'PLAID',
                          providerResponse: {
                            paymentId: 'payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a',
                            hostedlinkUrl:
                              'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss',
                            linkToken: 'link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff',
                          },
                        },
                      },
                    },
                    instructionSetId: 2481,
                    status: 202,
                  },
                },
                'Withdraw Funds': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 12000862,
                      instructionType: 'WITHDRAWAL',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43092641,
                      ibReferenceId: 132123,
                    },
                    instructionSetId: 2719,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      {
                        field: 'iraContributionType',
                        description: 'Invalid or Missing required parameter',
                      },
                      {
                        field: 'iraTaxYearType',
                        description: 'Invalid or Missing required parameter',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 2452,
                    instructionResult: {
                      clientInstructionId: 7008120,
                      instructionType: 'DEPOSIT',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092438,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 2591,
                    instructionResult: {
                      clientInstructionId: 7008150,
                      instructionType: 'DEPOSIT',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092565,
                      error: {
                        errorCode: 'NOT_IRA_ACCOUNT',
                        errorMessage: 'Account U46377 is not IRA',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals(['DEPOSIT', 'WITHDRAWAL']),
          instruction: Schema.Union([
            DepositFundsInstructionSchema,
            WithdrawFundsInstructionSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers/query',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'View Cash Balances',
      description:
        'View available cash for withdrawal with and without margin loan by accountId<br><br>**Scope**: `transfers.read`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createExternalCashTransfersQuery',
      responses: {
        '201': {
          description: 'Instruction successfully created and processed synchronously',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    QueryWithdrawableAmountsResponseSchema,
                    QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
                  ]),
                ),
              ),
              examples: {
                'Query Withdrawable Funds': {
                  value: {
                    status: 201,
                    instructionSetId: 17791,
                    instructionResult: {
                      accountId: 'U46377',
                      currency: 'EUR',
                      withdrawableAmount: 0,
                      withdrawableAmountNoBorrow: 0,
                      allowedTransferAmountToMaster: 0,
                      allowedTransferAmountToMasterNoBorrow: 0,
                      ibReferenceId: 0,
                      clientInstructionId: 7013230,
                      instructionType: 'QUERY_WITHDRAWABLE_FUNDS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43133309,
                    },
                  },
                },
                'Query Withdrawable Funds Without Origination Hold': {
                  value: {
                    status: 201,
                    instructionSetId: 17791,
                    instructionResult: {
                      accountId: 'U46377',
                      currency: 'EUR',
                      withdrawableAmountWithoutOriginationHold: 0,
                      withdrawableAmountWithoutOriginationHoldNoBorrow: 0,
                      ibReferenceId: 0,
                      clientInstructionId: 7013230,
                      instructionType: 'QUERY_WITHDRAWABLE_FUNDS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43133309,
                    },
                  },
                },
              },
            },
          },
        },
        '202': {
          description: 'Accepts request to create a new instruction asynchronously',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([AsynchronousInstructionResponseSchema])),
              ),
              examples: {
                'Query IRA Contributions': {
                  value: {
                    status: 202,
                    instructionSetId: 18640,
                    instructionResult: {
                      accountId: 'U1032333',
                      year: '2022',
                      ibReferenceId: 0,
                      clientInstructionId: 7013306,
                      instructionType: 'QUERY_IRA_CONTRIBUTIONS',
                      instructionStatus: 'PENDING',
                      instructionId: 43134474,
                      description:
                        'Query is being processed. Please poll for status 1 minutes later using FB status endpoint. No new queries will be allowed before this one is processed ',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'templateName', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 2445,
                    instructionResult: {
                      clientInstructionId: 12000610,
                      instructionType: 'QUERY_WITHDRAWABLE_FUNDS',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092429,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 2616,
                    instructionResult: {
                      clientInstructionId: 7008155,
                      instructionType: 'QUERY_WITHDRAWABLE_FUNDS',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092592,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U463756 does not exist',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals(['QUERY_WITHDRAWABLE_FUNDS', 'QUERY_IRA_CONTRIBUTIONS']),
          instruction: Schema.Union([QueryWithdrawableFundsSchema, QueryIRAContributionsSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/external-cash-transfers:bulk',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Cash Transfers (Deposit And Withdraw Fund)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkExternalCashTransfers',
      responses: {
        '202': {
          description: 'Accepts all instructions in Bulk request to create them asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema)),
              examples: {
                'Withdraw Funds': {
                  value: {
                    status: 202,
                    instructionSetId: 9094,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 9094,
                        instructionResult: {
                          clientInstructionId: 7012999,
                          instructionType: 'WITHDRAWAL',
                          instructionStatus: 'PENDING',
                          instructionId: 43100910,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 9094,
                        instructionResult: {
                          clientInstructionId: 7013000,
                          instructionType: 'WITHDRAWAL',
                          instructionStatus: 'PENDING',
                          instructionId: 43100911,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 9094,
                        instructionResult: {
                          clientInstructionId: 7013001,
                          instructionType: 'WITHDRAWAL',
                          instructionStatus: 'PENDING',
                          instructionId: 43100912,
                        },
                      },
                    ],
                  },
                },
                'Deposit Funds': {
                  value: {
                    status: 202,
                    instructionSetId: 9095,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 9095,
                        instructionResult: {
                          clientInstructionId: 7013002,
                          instructionType: 'DEPOSIT',
                          instructionStatus: 'PENDING',
                          instructionId: 43100913,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 9095,
                        instructionResult: {
                          clientInstructionId: 7013003,
                          instructionType: 'DEPOSIT',
                          instructionStatus: 'PENDING',
                          instructionId: 43100914,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 9095,
                        instructionResult: {
                          clientInstructionId: 7013004,
                          instructionType: 'DEPOSIT',
                          instructionStatus: 'PENDING',
                          instructionId: 43100915,
                        },
                      },
                    ],
                  },
                },
                'Deposit Funds - Open Banking': {
                  value: {
                    status: 202,
                    instructionSetId: 9096,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 9096,
                        instructionResult: {
                          clientInstructionId: 7013051,
                          instructionType: 'DEPOSIT',
                          instructionStatus: 'PROCESSED',
                          instructionId: 43100916,
                          depositDetails: {
                            currency: 'EUR',
                            amount: 100,
                            openBanking: {
                              serviceProvider: 'PLAID',
                              providerResponse: {
                                paymentId: 'payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a',
                                hostedlinkUrl:
                                  'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss',
                                linkToken: 'link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff',
                              },
                            },
                          },
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 9096,
                        instructionResult: {
                          clientInstructionId: 7013052,
                          instructionType: 'DEPOSIT',
                          instructionStatus: 'PROCESSED',
                          instructionId: 43100917,
                          depositDetails: {
                            currency: 'GBP',
                            amount: 50,
                            openBanking: {
                              serviceProvider: 'PLAID',
                              providerResponse: {
                                paymentId: 'payment-sandbox-56d7c09c-58cc-5829-bdff-c07bbe6f69gg',
                                hostedlinkUrl:
                                  'https://secure.plaid.com/hl/ns91q2p54p03pp0374osqp52orqq2s14tt',
                                linkToken: 'link-sandbox-56d7c09c-58cc-5829-bdff-c07bbe6f69gg',
                              },
                            },
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '207': {
          description:
            'Some or all instructions are rejected, some (if any) are accepted for asynchronous creation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema)),
              examples: {
                'Withdraw Funds': {
                  value: {
                    instructionResults: [
                      {
                        status: 422,
                        instructionSetId: 4433,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 12001927,
                          instructionType: 'WITHDRAWAL',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096326,
                          error: {
                            errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                            errorMessage: 'Account U10000766667 does not exist',
                          },
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4433,
                        instructionResult: {
                          clientInstructionId: 12001928,
                          instructionType: 'WITHDRAWAL',
                          instructionStatus: 'PENDING',
                          instructionId: 43096327,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4433,
                        instructionResult: {
                          clientInstructionId: 12001929,
                          instructionType: 'WITHDRAWAL',
                          instructionStatus: 'PENDING',
                          instructionId: 43096328,
                        },
                      },
                    ],
                    instructionSetId: 4433,
                    status: 207,
                  },
                },
                'Deposit Funds': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4493,
                        instructionResult: {
                          clientInstructionId: 7011098,
                          instructionType: 'DEPOSIT',
                          instructionStatus: 'PENDING',
                          instructionId: 43096768,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4493,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011099,
                          instructionType: 'DEPOSIT',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096769,
                          error: {
                            errorCode: 'NOT_IRA_ACCOUNT',
                            errorMessage: 'Account U46377 is not IRA',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4493,
                    status: 207,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Returns a Problem detail instance representing a bad request. Returned even if only one instruction in the bulk upload has syntactical errors.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'accountId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals(['DEPOSIT', 'WITHDRAWAL']),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Cancel Request',
      description:
        'Cancel request by instructionId.<br><br>**Scope**: `instructions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createInstructionsCancel',
      responses: {
        '201': {
          description: 'Instruction successfully created and processed synchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SynchronousInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    instructionResult: {
                      clientInstructionId: 12001810,
                      instructionType: 'CANCEL_INSTRUCTION',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43094179,
                    },
                    instructionSetId: 3763,
                    status: 201,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'instructionId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 3766,
                    instructionResult: {
                      clientInstructionId: 12001813,
                      instructionType: 'CANCEL_INSTRUCTION',
                      instructionStatus: 'REJECTED',
                      instructionId: 43094182,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 3765,
                    instructionResult: {
                      clientInstructionId: 12001812,
                      instructionType: 'CANCEL_INSTRUCTION',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092592,
                      error: {
                        errorCode: 'ERROR_INSTR_ID_AND_CP_NOT_RELATED',
                        errorMessage:
                          'Instruction Id: 43092775 not related to counterparty qatester',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('CANCEL_INSTRUCTION'),
          instruction: CancelInstructionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/cancel:bulk',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Cancel Instructions',
      description: '<br>**Scope**: `instructions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkInstructionsCancel',
      responses: {
        '202': {
          description: 'Accepts all instructions in Bulk request to create them asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema)),
              examples: {
                Response: {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 3855,
                        instructionResult: {
                          clientInstructionId: 12001861,
                          instructionType: 'CANCEL_INSTRUCTION',
                          instructionStatus: 'PROCESSED',
                          instructionId: 43094281,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 3855,
                        instructionResult: {
                          clientInstructionId: 12001862,
                          instructionType: 'CANCEL_INSTRUCTION',
                          instructionStatus: 'PROCESSED',
                          instructionId: 43094282,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 3855,
                        instructionResult: {
                          clientInstructionId: 12001863,
                          instructionType: 'CANCEL_INSTRUCTION',
                          instructionStatus: 'PROCESSED',
                          instructionId: 43094283,
                        },
                      },
                    ],
                    instructionSetId: 3855,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '207': {
          description:
            'Some or all instructions are rejected, some (if any) are accepted for asynchronous creation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema)),
              examples: {
                Response: {
                  value: {
                    instructionResults: [
                      {
                        status: 422,
                        instructionSetId: 4437,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 12001947,
                          instructionType: 'CANCEL_INSTRUCTION',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096386,
                          error: {
                            errorCode: 'ERROR_INSTR_ID_AND_CP_NOT_RELATED',
                            errorMessage:
                              'Instruction Id: 43096326 not related to counterparty qatester',
                          },
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4437,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 12001948,
                          instructionType: 'CANCEL_INSTRUCTION',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096387,
                          error: {
                            errorCode: 'ERROR_CANCELLATION_NOT_ALLOWED',
                            errorMessage:
                              'Transaction id 43096328 cannot be cancelled. Locking is not enabled for transaction type DEPOSIT',
                          },
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4437,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 12001949,
                          instructionType: 'CANCEL_INSTRUCTION',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096388,
                          error: {
                            errorCode: 'ERROR_CANCELLATION_NOT_ALLOWED',
                            errorMessage:
                              'Transaction id 43096327 cannot be cancelled. Locking is not enabled for transaction type DEPOSIT',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4437,
                    status: 207,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Returns a Problem detail instance representing a bad request. Returned even if only one instruction in the bulk upload has syntactical errors.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'accountId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('CANCEL_INSTRUCTION'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/instructions/query',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Get Transaction History',
      description:
        'Query list of recent transactions (up to 30 days) based on accountId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createInstructionsQuery',
      responses: {
        '202': {
          description: 'Accepts request to create a new instruction asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema)),
              examples: {
                'Query Recent Instructions': {
                  value: {
                    instructionResult: {
                      ibReferenceId: 0,
                      clientInstructionId: 7009001,
                      instructionType: 'QUERY_RECENT_INSTRUCTIONS',
                      instructionStatus: 'PENDING',
                      instructionId: 43094002,
                      code: 'PENDING',
                      description:
                        'Query is being processed. Please poll for status 1 minutes later using FB status endpoint. No new queries will be allowed before this one is processed',
                    },
                    instructionSetId: 3702,
                    status: 202,
                  },
                },
                'Query Recent Instructions - Transaction Type not specified': {
                  value: {
                    instructionResult: {
                      ibReferenceId: 0,
                      clientInstructionId: 7009001,
                      instructionType: 'QUERY_RECENT_INSTRUCTIONS',
                      instructionStatus: 'PENDING',
                      instructionId: 43094002,
                      code: 'PENDING',
                      description:
                        'Query is being processed. Please poll for status 1 minutes later using FB status endpoint. No new queries will be allowed before this one is processed',
                    },
                    instructionSetId: 3702,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'templateName', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 2445,
                    instructionResult: {
                      clientInstructionId: 12000610,
                      instructionType: 'QUERY_RECENT_INSTRUCTIONS',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092429,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 2616,
                    instructionResult: {
                      clientInstructionId: 7008155,
                      instructionType: 'QUERY_RECENT_INSTRUCTIONS',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092592,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U1 does not exist',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('QUERY_RECENT_INSTRUCTIONS'),
          instruction: QueryRecentInstructionsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Internally',
      description:
        'Transfer positions internally between two accounts with Interactive Brokers<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createInternalAssetTransfers',
      responses: {
        '202': {
          description: 'Accepts request to create a new instruction asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    instructionResult: {
                      clientInstructionId: 7008152,
                      instructionType: 'INTERNAL_POSITION_TRANSFER',
                      instructionStatus: 'PENDING',
                      instructionId: 43092590,
                    },
                    instructionSetId: 2614,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      {
                        field: 'conid/tradingInstrumentDescription',
                        description:
                          'For internal position transfer either con_id or trading_product must be present',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 29365,
                    instructionResult: {
                      clientInstructionId: 7013589,
                      instructionType: 'INTERNAL_POSITION_TRANSFER',
                      instructionStatus: 'REJECTED',
                      instructionId: 43147081,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 29367,
                    instructionResult: {
                      clientInstructionId: 7013593,
                      instructionType: 'INTERNAL_POSITION_TRANSFER',
                      instructionStatus: 'REJECTED',
                      instructionId: 43147085,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U1969557 does not exist',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('INTERNAL_POSITION_TRANSFER'),
          instruction: InternalPositionTransferInstructionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-asset-transfers:bulk',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Internal Asset Transfers Between The Provided Account Id Pairs',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkInternalAssetTransfers',
      responses: {
        '202': {
          description: 'Accepts all instructions in Bulk request to create them asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema)),
              examples: {
                'Internal Position Transfer': {
                  value: {
                    status: 202,
                    instructionSetId: 9096,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 9096,
                        instructionResult: {
                          clientInstructionId: 7013005,
                          instructionType: 'INTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43100916,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 9096,
                        instructionResult: {
                          clientInstructionId: 7013006,
                          instructionType: 'INTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43100917,
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '207': {
          description:
            'Some or all instructions are rejected, some (if any) are accepted for asynchronous creation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema)),
              examples: {
                'Internal Position Transfer': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4496,
                        instructionResult: {
                          clientInstructionId: 7011107,
                          instructionType: 'INTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096774,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4496,
                        instructionResult: {
                          clientInstructionId: 7011108,
                          instructionType: 'INTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096775,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4496,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011109,
                          instructionType: 'INTERNAL_POSITION_TRANSFER',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096776,
                          error: {
                            errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                            errorMessage: 'Account U463756 does not exist',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4496,
                    status: 207,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Returns a Problem detail instance representing a bad request. Returned even if only one instruction in the bulk upload has syntactical errors.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'accountId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('INTERNAL_POSITION_TRANSFER'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Transfer Cash Internally',
      description:
        'Transfer cash internally between two accounts with Interactive Brokers.<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createInternalCashTransfers',
      responses: {
        '201': {
          description:
            'Creates a new instruction synchronously, e.g., for Internal Cash Transfer w/o dateTimeToOccur',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SynchronousInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    instructionResult: {
                      clientInstructionId: 1013032,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43091814,
                      ibReferenceId: 132123,
                    },
                    instructionSetId: 1703,
                    status: 201,
                  },
                },
              },
            },
          },
        },
        '202': {
          description: 'Accepts request to create a new instruction asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    instructionResult: {
                      clientInstructionId: 1013031,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'PENDING',
                      instructionId: 43091814,
                    },
                    instructionSetId: 1703,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'sourceAccountId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 1401,
                    instructionResult: {
                      clientInstructionId: 1013326,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'REJECTED',
                      instructionId: 11132096,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied for InternalCashTransfer Instruction',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 1402,
                    instructionResult: {
                      clientInstructionId: 1013328,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'REJECTED',
                      instructionId: 11132098,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U39 does not exist',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Internal Server Error',
                    status: 500,
                    detail: 'Internal Server Error',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('INTERNAL_CASH_TRANSFER'),
          instruction: InternalCashTransferInstructionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/internal-cash-transfers:bulk',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple Internal Cash Transfers Between The Provided Account Id Pairs',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkInternalCashTransfers',
      responses: {
        '202': {
          description: 'Accepts all instructions in Bulk request to create them asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema)),
              examples: {
                'Internal Cash Transfer Bulk - All Accepted': {
                  value: {
                    status: 202,
                    instructionSetId: 912839128309,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 912839128309,
                        instructionResult: {
                          clientInstructionId: 1012983,
                          instructionType: 'INTERNAL_CASH_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 45123654,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 912839128309,
                        instructionResult: {
                          clientInstructionId: 1012983,
                          instructionType: 'INTERNAL_CASH_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 45123655,
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '207': {
          description:
            'Some or all instructions are rejected, some (if any) are accepted for asynchronous creation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema)),
              examples: {
                'Internal Cash Transfer Bulk - Mixed Status': {
                  value: {
                    status: 207,
                    instructionSetId: 912839128309,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 912839128309,
                        instructionResult: {
                          clientInstructionId: 1012983,
                          instructionType: 'INTERNAL_CASH_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 45123654,
                        },
                      },
                      {
                        type: '/simple',
                        title: 'Business Error',
                        status: 422,
                        instructionSetId: 912839128309,
                        instructionResult: {
                          clientInstructionId: 1012984,
                          instructionType: 'INTERNAL_CASH_TRANSFER',
                          instructionStatus: 'REJECTED',
                          instructionId: 45123655,
                          error: {
                            errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                            errorMessage: 'Account U1 does not exist',
                          },
                        },
                      },
                      {
                        type: '/invalid-argument',
                        title: 'Bad Request',
                        status: 400,
                        detail: "Input is not a JSON Object or doesn't contain all expected fields",
                        invalidArguments: [
                          { field: 'sourceAccountId', description: 'Missing required parameter' },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Returns a Problem detail instance representing a bad request. Returned even if only one instruction in the bulk upload has syntactical errors.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literal('INTERNAL_CASH_TRANSFER'),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Apply PTC CSV',
      description:
        'Applies previously verified CSV changes. Requires two tokens:\n\n**Authorization header** — RS256-signed JWT containing an `accountId` claim, used to identify the master account. A missing or invalid token does not return HTTP 401; the request proceeds and fails at validation with `success: false`.\n\n**Request body** — a separate RS256-signed JWT (validity: 1 minute) whose payload contains the request claims (`userName`, `requestId`, `payload`, and optionally `isEmpTrack`). The `requestId` must match a prior successful `/csv/v2/verify` call.\n\nFailures that occur before the body JWT payload is parsed (inactive token, missing payload) return `success: false` without a `requestId` field.<br><br>**Scope**: `restrictions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'applyCSV',
      responses: { '200': CSVResultResponse },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/restrictions/verify',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Verify PTC CSV',
      description:
        'Validates CSV content without applying changes. Must be called before `/csv/v2/apply` with the same `requestId`.\n\nThe master account identity is resolved from the `accountId` claim in the Authorization header JWT. Do not include `masterAcctId` in the request body.\n\nA missing or invalid Authorization header does not return HTTP 401. The request proceeds and fails at validation with `success: false, message: "Master account not specified and not emp track"` unless `isEmpTrack: T` is set in the body.<br><br>**Scope**: `restrictions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'verifyCSV',
      responses: { '200': CSVResultResponse },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-browser-sessions',
    describeRoute({
      tags: ['Authorization SSO Browser Sessions'],
      summary: 'Create SSO Browser Session.',
      description:
        '<br>**Scope**: `sso-browser-sessions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createSsoBrowserSessions',
      responses: {
        '200': {
          description:
            'Create a Single Sign On (SSO) to access the IBKR hosted portal (White Branded).',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateBrowserSessionResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/sso-sessions',
    describeRoute({
      tags: ['Authorization SSO Sessions'],
      summary: 'Create A New SSO Session On Behalf Of An End-user.',
      description: '<br>**Scope**: `sso-sessions.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createSsoSessions',
      responses: {
        '200': {
          description:
            'Returns a JSON object containing a reference to the newly created SSO session.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateSessionResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/statements',
    describeRoute({
      tags: ['Account Management Reports'],
      summary: 'Generates Statements In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.read` OR `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createStatements',
      responses: {
        '200': {
          description: 'Returns a JSON object containing the relevant statement.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetStatementsResponseSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '402': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedAccessResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StmtRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-documents',
    describeRoute({
      tags: ['Account Management Reports'],
      summary: 'Fetch Tax Forms In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createTaxDocuments',
      responses: {
        '200': {
          description: 'Returns a JSON object containing the relevant Tax Form.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxFormResponseSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '402': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedAccessResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaxFormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/tax-vouchers',
    describeRoute({
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Create Tax Voucher Requests',
      description:
        'Creates tax voucher requests from a signed JWT payload. The request body must be a signed OAuth2 JWT (text/plain) whose decoded payload contains the list of tax voucher requests.<br><br>**Scope**: `tax-vouchers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createTaxVoucherRequests',
      responses: {
        '200': {
          description: 'Tax voucher requests created successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaxVoucherDTOSchema))),
            },
          },
        },
        '400': {
          description: 'Invalid request body',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'OAuth2 JWT verification failed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v1/trade-confirmations',
    describeRoute({
      tags: ['Account Management Reports'],
      summary: 'Fetch Trade Confirmations In Supported Formats Based On Request Parameters.',
      description:
        '<br>**Scope**: `statements.write` OR `reports.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createTradeConfirmations',
      responses: {
        '200': {
          description: 'Returns a JSON object containing the relevant Trade Confirmation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TradeConfirmationResponseSchema)),
            },
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '402': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedAccessResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TradeConfirmationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Transfer Positions Externally (FOP, DWAC, Complex Asset Transfer)',
      description:
        'Initiate request to submit external position transfer. Methods- Basic FOP, FOP, DWAC. More information on transfer methods can be found here - https://www.interactivebrokers.com/campus/trading-lessons/cash-and-position-transfers/<br><br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'createExternalAssetTransfers_2',
      responses: {
        '202': {
          description: 'Accepts request to create a new instruction asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionResponseSchema)),
              examples: {
                FOP: {
                  value: {
                    instructionResult: {
                      clientInstructionId: 1013031,
                      instructionType: 'FOP',
                      instructionStatus: 'PENDING',
                      instructionId: 43091814,
                    },
                    instructionSetId: 1703,
                    status: 202,
                  },
                },
                DWAC: {
                  value: {
                    instructionResult: {
                      clientInstructionId: 1013031,
                      instructionType: 'DWAC',
                      instructionStatus: 'PENDING',
                      instructionId: 43091814,
                    },
                    instructionSetId: 1703,
                    status: 202,
                  },
                },
                'Complex Asset Transfer': {
                  value: {
                    instructionResult: {
                      clientInstructionId: 80188,
                      instructionType: 'COMPLEX_ASSET_TRANSFER',
                      instructionStatus: 'PENDING',
                      instructionId: 43093833,
                    },
                    instructionSetId: 3549,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'assetType', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Forbidden',
                    status: 403,
                    detail: 'Permission denied- Insufficient rights for using resource',
                    instructionSetId: 2615,
                    instructionResult: {
                      clientInstructionId: 2611,
                      instructionType: 'FOP',
                      instructionStatus: 'REJECTED',
                      instructionId: 12000763,
                      error: {
                        errorCode: 'ERROR_PERMISSION_DENIED',
                        errorMessage: 'Permission denied- Insufficient rights for using resource',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Returns a Problem detail instance representing a business error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BusinessRejectResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Business Error',
                    status: 422,
                    detail:
                      'Funds & Banking: Server cannot process your request because it contains invalid data',
                    instructionSetId: 2616,
                    instructionResult: {
                      clientInstructionId: 7008155,
                      instructionType: 'FOP',
                      instructionStatus: 'REJECTED',
                      instructionId: 43092592,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U1969557 does not exist',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instruction: Schema.Union([
            FopInstructionV2Schema,
            DwacInstructionV2Schema,
            ComplexAssetTransferInstructionV2Schema,
            ExternalPositionTransferV2Schema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gw/api/v2/external-asset-transfers:bulk',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Creates Multiple External Asset Transfers (Fop, DWAC And Complex Asset Transfer)',
      description: '<br>**Scope**: `transfers.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'bulkExternalAssetTransfers_2',
      responses: {
        '202': {
          description: 'Accepts all instructions in Bulk request to create them asynchronously',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsynchronousInstructionSetResponseSchema)),
              examples: {
                FOP: {
                  value: {
                    status: 202,
                    instructionSetId: 1526,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 1526,
                        instructionResult: {
                          clientInstructionId: 12003434,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132295,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1526,
                        instructionResult: {
                          clientInstructionId: 12003435,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132296,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1526,
                        instructionResult: {
                          clientInstructionId: 12003436,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132297,
                        },
                      },
                    ],
                  },
                },
                DWAC: {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4498,
                        instructionResult: {
                          clientInstructionId: 7011115,
                          instructionType: 'DWAC',
                          instructionStatus: 'PENDING',
                          instructionId: 43096780,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4498,
                        instructionResult: {
                          clientInstructionId: 7011116,
                          instructionType: 'DWAC',
                          instructionStatus: 'PENDING',
                          instructionId: 43096781,
                        },
                      },
                    ],
                    instructionSetId: 4498,
                    status: 202,
                  },
                },
                'Complex Asset Transfer': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4502,
                        instructionResult: {
                          clientInstructionId: 7011138,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096791,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4502,
                        instructionResult: {
                          clientInstructionId: 7011139,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096792,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4502,
                        instructionResult: {
                          clientInstructionId: 7011140,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096793,
                        },
                      },
                    ],
                    instructionSetId: 4502,
                    status: 202,
                  },
                },
              },
            },
          },
        },
        '207': {
          description:
            'Some or all instructions are rejected, some (if any) are accepted for asynchronous creation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema)),
              examples: {
                FOP: {
                  value: {
                    status: 207,
                    instructionSetId: 1527,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 1527,
                        instructionResult: {
                          clientInstructionId: 12003438,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132298,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 1527,
                        instructionResult: {
                          clientInstructionId: 12003439,
                          instructionType: 'FOP',
                          instructionStatus: 'PENDING',
                          instructionId: 11132299,
                        },
                      },
                      {
                        type: '/simple',
                        title: 'Business Error',
                        status: 422,
                        instructionSetId: 1527,
                        instructionResult: {
                          clientInstructionId: 12003440,
                          instructionType: 'FOP',
                          instructionStatus: 'REJECTED',
                          instructionId: 11132300,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U463773 not related to counterparty qatester',
                          },
                        },
                      },
                    ],
                  },
                },
                DWAC: {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4499,
                        instructionResult: {
                          clientInstructionId: 7011118,
                          instructionType: 'DWAC',
                          instructionStatus: 'PENDING',
                          instructionId: 43096782,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4499,
                        instructionResult: {
                          clientInstructionId: 7011119,
                          instructionType: 'DWAC',
                          instructionStatus: 'PENDING',
                          instructionId: 43096783,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4499,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011120,
                          instructionType: 'DWAC',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096784,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U463773 not related to counterparty qatester',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4499,
                    status: 207,
                  },
                },
                'Complex Asset Transfer': {
                  value: {
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 4503,
                        instructionResult: {
                          clientInstructionId: 7011142,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096794,
                        },
                      },
                      {
                        status: 202,
                        instructionSetId: 4503,
                        instructionResult: {
                          clientInstructionId: 7011143,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 43096795,
                        },
                      },
                      {
                        status: 422,
                        instructionSetId: 4503,
                        type: '/simple',
                        title: 'Business Error',
                        instructionResult: {
                          clientInstructionId: 7011144,
                          instructionType: 'COMPLEX_ASSET_TRANSFER',
                          instructionStatus: 'REJECTED',
                          instructionId: 43096796,
                          error: {
                            errorCode: 'ERROR_ACCOUNT_CP_NOT_RELATED',
                            errorMessage: 'Account U3991292 not related to counterparty qatester',
                          },
                        },
                      },
                    ],
                    instructionSetId: 4503,
                    status: 207,
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Returns a Problem detail instance representing a bad request. Returned even if only one instruction in the bulk upload has syntactical errors.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/invalid-argument',
                    title: 'Bad Request',
                    status: 400,
                    detail: "Input is not a JSON Object or doesn't contain all expected fields",
                    invalidArguments: [
                      { field: 'accountId', description: 'Missing required parameter' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instructionType: Schema.Literals([
            'DWAC',
            'FOP',
            'COMPLEX_ASSET_TRANSFER',
            'EXTERNAL_POSITION_TRANSFER',
          ]),
          instructions: Schema.Array(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/status',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Get Status By Account',
      description:
        'Query status of account by accountId<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsStatus',
      responses: {
        '200': {
          description: 'Query status of account by accountId.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStatusResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/accounts/:accountId/status',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Update Status By Account',
      description:
        'Query status of account by accountId<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'updateAccountsStatus',
      responses: {
        '200': {
          description: 'Query status of account by accountId.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStatusResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests/:requestId/status',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: 'Get Status Of A Request',
      description:
        'Returns status for account management request<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getRequestsStatus',
      responses: {
        '200': {
          description: 'Returns status for account management request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([AmRequestStatusResponseSchema, StatusResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['response', 'update']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/gw/api/v1/requests/:requestId/status',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: 'Update Status Of An Am Request',
      description:
        'This api will be used to update the status of am request<br><br>**Scope**: `accounts.write`<br>**Security Policy**: `Signed JWT`',
      operationId: 'updateRequestsStatus',
      responses: {
        '200': {
          description: 'This api will be used to update the status of am request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AmRequestStatusResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/login-messages',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Get Login Messages',
      description:
        'Query all accounts associated with ‘Client ID’ that have incomplete login message<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listAccountsLoginMessages',
      responses: {
        '200': {
          description:
            'Query all accounts associated with ‘Client ID’ that have incomplete login message',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginMessageResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginMessageRequest: Schema.Struct({
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            offset: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
            ),
            limit: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
            ),
            status: Schema.optionalKey(
              Schema.Literals([
                'N',
                'O',
                'P',
                'C',
                'A',
                'E',
                'F',
                'I',
                'J',
                'L',
                'M',
                'R',
                'W',
                'Q',
              ]),
            ),
            type: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/status',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Get Account Status: Bulk Request',
      description:
        "Query status of all accounts associated with ‘Client ID'<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'listAccountsStatus',
      responses: {
        '200': {
          description: "Query status of all accounts associated with ‘Client ID'",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStatusBulkResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountStatusRequest: Schema.Struct({
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            offset: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
            ),
            limit: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
            ),
            status: Schema.optionalKey(
              Schema.Literals([
                'N',
                'O',
                'P',
                'C',
                'A',
                'E',
                'F',
                'I',
                'J',
                'L',
                'M',
                'R',
                'W',
                'Q',
              ]),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/details',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Get Account Information',
      description: '<br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsDetails',
      responses: {
        '200': {
          description:
            'View information associated with account including contact data, financial information and trading configuration.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountDetailsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/kyc',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Retrieve Au10Tix URL',
      description:
        'Generate URL address to complete real-time KYC verification using Au10Tix<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsKyc',
      responses: {
        '200': {
          description: 'Generate URL address to complete real-time KYC verification using Au10Tix',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Au10TixDetailResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/accounts/:accountId/login-messages',
    describeRoute({
      tags: ['Account Management Accounts'],
      summary: 'Get Login Message By Account',
      description:
        'Query login messages assigned by accountId<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getAccountsLoginMessages',
      responses: {
        '200': {
          description: 'Query login messages assigned by accountId',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginMessageResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/client-instructions/:clientInstructionId',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Get Status For ClientInstructionId',
      description:
        'Retrieve status of request by clientInstructionId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getClientInstructions',
      responses: {
        '200': {
          description: 'Returns the status of an instruction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    InstructionPollingResponseSchema,
                    InstructionResponseSchema,
                    QueryRecentInstructionResponseSchema,
                    DepositFundsPollingResponseSchema,
                    QueryIRAContributionsResponseSchema,
                  ]),
                ),
              ),
              examples: {
                'Polling Status Pending': {
                  value: {
                    status: 200,
                    instructionResult: {
                      clientInstructionId: 7008156,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'PENDING',
                      instructionId: 43092595,
                    },
                    instructionSetId: 2650,
                  },
                },
                'Polling Status Processed': {
                  value: {
                    status: 200,
                    instructionResult: {
                      clientInstructionId: 7008157,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43092596,
                    },
                    instructionSetId: 2651,
                  },
                },
                'Polling Status - Open Banking Instruction': {
                  value: {
                    status: 200,
                    instructionSetId: 924413,
                    instructionResult: {
                      ibReferenceId: 322257437,
                      clientInstructionId: 11111346,
                      instructionType: 'OPEN_BANKING_INSTRUCTION',
                      instructionStatus: 'PROCESSED',
                      instructionId: 703893229,
                      details: {
                        bankInstructionName: 'Starling(1111)',
                        type: 'DEBIT',
                        serviceProvider: 'PLAID',
                        currency: 'EUR',
                        bankRoutingNumber: 'MONGBFDFXXX',
                        bankAccountNumber: '*****1111',
                      },
                    },
                  },
                },
                'Polling Status - Withdrawal Instruction': {
                  value: {
                    status: 200,
                    instructionSetId: 929604,
                    instructionResult: {
                      ibReferenceId: 322374720,
                      clientInstructionId: 11111445,
                      instructionType: 'WITHDRAWAL_INSTRUCTION',
                      instructionStatus: 'PROCESSED',
                      instructionId: 704094343,
                      details: {
                        bankInstructionName: 'Starling - LVP',
                        type: 'CREDIT',
                        currency: 'GBP',
                        bankRoutingNumber: 'MONZGB2LXXX',
                        bankAccountNumber: '*****1111',
                      },
                    },
                  },
                },
                'Polling Status Query Recent Instruction': {
                  value: {
                    status: 200,
                    instructionSetId: 881284,
                    instructionResult: {
                      instructionHistory: {
                        historyMaxDepthNumberOfDays: 30,
                        historyMaxDepthNumberOfInstruction: 100000,
                        result: [
                          {
                            clientInstructionId: 13050551,
                            ibInstructionId: 703818628,
                            instructionType: 'DEPOSIT',
                            requestDate: '2025-11-05T00:20:06-05',
                            status: 'PROCESSED',
                            amount: 100,
                            currency: 'USD',
                            instructionSetId: 881209,
                          },
                          {
                            clientInstructionId: 13050504,
                            ibInstructionId: 703818069,
                            instructionType: 'DEPOSIT',
                            requestDate: '2025-11-03T07:37:04-05',
                            status: 'PROCESSED',
                            amount: 100,
                            currency: 'USD',
                            instructionSetId: 880813,
                          },
                          {
                            clientInstructionId: 13050492,
                            ibInstructionId: 703818065,
                            instructionType: 'DEPOSIT',
                            requestDate: '2025-11-03T07:34:57-05',
                            status: 'PROCESSED',
                            amount: 100,
                            currency: 'USD',
                            instructionSetId: 880811,
                          },
                        ],
                      },
                      ibReferenceId: 0,
                      clientInstructionId: 13050609,
                      instructionType: 'QUERY_RECENT_INSTRUCTIONS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 703818685,
                    },
                  },
                },
                'Polling Status - Deposit Instruction': {
                  value: {
                    status: 200,
                    instructionSetId: 3673,
                    instructionResult: {
                      ibReferenceId: 166903389,
                      clientInstructionId: 1091115677,
                      instructionType: 'DEPOSIT',
                      instructionStatus: 'PROCESSED',
                      instructionId: 11177823,
                    },
                  },
                },
                'Polling Status - Deposit Instruction (Open Banking)': {
                  value: {
                    status: 200,
                    instructionSetId: 2481,
                    instructionResult: {
                      ibReferenceId: 322257437,
                      clientInstructionId: 7013051,
                      instructionType: 'DEPOSIT',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43092469,
                      depositDetails: {
                        currency: 'EUR',
                        amount: 100,
                        openBanking: {
                          serviceProvider: 'PLAID',
                          providerResponse: {
                            paymentId: 'payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a',
                            hostedlinkUrl:
                              'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss',
                            linkToken: 'link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff',
                          },
                        },
                      },
                    },
                  },
                },
                'Polling Status - Query IRA Contributions': {
                  value: {
                    status: 200,
                    instructionSetId: 18642,
                    instructionResult: {
                      accountId: 'U68903',
                      year: '2003',
                      iraType: 'ROTH NEW',
                      contributions: [
                        {
                          maximumContributionLimit: 4000,
                          yearToDateContribution: 3500,
                          allowedContributionLimit: 500,
                        },
                      ],
                      ibReferenceId: 0,
                      clientInstructionId: 7013308,
                      instructionType: 'QUERY_IRA_CONTRIBUTIONS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43134476,
                    },
                  },
                },
                'Polling Status - Query IRA Contributions (SEP Accounts)': {
                  value: {
                    status: 200,
                    instructionSetId: 18640,
                    instructionResult: {
                      accountId: 'U1032333',
                      year: '2022',
                      iraType: 'SEP',
                      contributions: [
                        {
                          type: 'EMPLOYEE',
                          maximumContributionLimit: 7000,
                          yearToDateContribution: 0,
                        },
                        {
                          type: 'EMPLOYER',
                          maximumContributionLimit: 58000,
                          yearToDateContribution: 0,
                        },
                      ],
                      ibReferenceId: 0,
                      clientInstructionId: 7013306,
                      instructionType: 'QUERY_IRA_CONTRIBUTIONS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43134474,
                    },
                  },
                },
              },
            },
          },
        },
        '208': {
          description:
            'Client tried to reuse the same instructionId for more than one transaction. Returning the status for the first registered transaction under given instructionId (when there were no duplicates yet). Reconcile based on instructionSetId',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    status: 208,
                    instructionResult: {
                      clientInstructionId: 1013025,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'REJECTED',
                      instructionId: 43091799,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U1 does not exist',
                      },
                    },
                    instructionSetId: 1686,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Returns a Problem detail instance representing a not found request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Not found',
                    status: 404,
                    detail:
                      'Funds & Banking: Could not get status for clientId: qatester, transactionId : 72308156',
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          clientInstructionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/echo/https',
    describeRoute({
      tags: ['Utilities Echo'],
      summary: 'Echo A Request With HTTPS Security Policy Back After Validation.',
      description: '<br>**Scope**: `echo.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listEchoHttps',
      responses: {
        '200': {
          description: 'Returns a JSON object containing the request parameters.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EchoResponseSchema)) },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/enumerations/complex-asset-transfer',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: 'Get A List Of Participating Brokers For The Given Asset Type',
      description:
        'Get list of brokers supported for given asset transfer type<br><br>**Scope**: `enumerations.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listEnumerationsComplexAssetTransfer',
      responses: {
        '200': {
          description: 'Returns list of brokers supported for given asset type',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBrokerListResponseSchema)),
              examples: {
                Response: {
                  value: {
                    instructionType: 'COMPLEX_ASSET_TRANSFER',
                    brokers: [
                      'DONNER & REUSCHEL',
                      'IBROKER GLOBAL MARKETS SOCIEDAD DE VALORES, S.A',
                      'EQUATEX 4500',
                      'IMAGI  BROKERAGE LIMITED',
                      'V-BANK',
                      'ADMIRAL MARKETS UK LTD',
                      'ALFA BANK',
                      'YICKO SECURITIES LIMITED',
                      'BLACKWELL GLOBAL SECURITIES LIMITED',
                      'EQUINITI',
                      'KAISA FINANCIAL GROUP COMPANY LIMITED',
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a not found request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Bad Request',
                    status: 400,
                    detail:
                      'Request path does not contain all expected fields, please consult provided documentation, escalate to IB contact if issue persists',
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ instructionType: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/enumerations/:enumerationType',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: 'Get Enumerations',
      description:
        'Used to query list of enumerations for attributes included within extPositionsTransfers, occupation, employerBusiness, financialInformation, affiliationDetails, tradingPermissions, etc.<br><br>**Scope**: `accounts.read` OR `enumerations.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getEnumerations',
      responses: {
        '200': {
          description: 'Get enumerations',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnumerationResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ enumeration: EnumerationTypeSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(Schema.String),
          ibEntity: Schema.optionalKey(Schema.String),
          mdStatusNonPro: Schema.optionalKey(Schema.String),
          'form-number': Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(
            Schema.Literals([
              'en',
              'ar',
              'de',
              'es',
              'fr',
              'he',
              'hu',
              'it',
              'ja',
              'nl',
              'pt',
              'ru',
              'zh_CN',
              'zh_TW',
            ]),
          ),
          accountId: Schema.optionalKey(Schema.String),
          userName: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          citizenship: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: 'Get Forms',
      description:
        'Get forms<br><br>**Scope**: `accounts.read` OR `forms.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listForms',
      responses: {
        '200': {
          description: 'Get forms',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormFileResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formNo: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ),
          ),
          getDocs: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          toDate: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          projection: Schema.Literals(['PAYLOAD', 'DOCS', 'NONE']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('NONE')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/forms/required-forms',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: 'Get Required Forms',
      description:
        'Get required forms<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listFormsRequiredForms',
      responses: {
        '200': {
          description: 'Get required forms',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequiredFormsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requiredFormsRequest: Schema.Struct({
            residenceCountry: Schema.optionalKey(Schema.String),
            accountType: Schema.optionalKey(Schema.String),
            applicantType: Schema.optionalKey(Schema.String),
            processType: Schema.optionalKey(Schema.String),
            ira: Schema.optionalKey(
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
            iraType: Schema.optionalKey(Schema.String),
            requestedSYEP: Schema.optionalKey(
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
            requestedFCBP: Schema.optionalKey(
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
            additionalAccount: Schema.optionalKey(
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
            additionalApplicant: Schema.optionalKey(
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
            mifidCategory: Schema.optionalKey(Schema.String),
            tradingPermissions: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
            capability: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
            faTradingAccount: Schema.optionalKey(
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
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instruction-sets/:instructionSetId',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Get Status For InstructionSetId',
      description:
        'Retrieve status of all requests associated with instructionSetId.<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getInstructionSets',
      responses: {
        '200': {
          description: 'Returns the status multiple instructions.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMultiStatusResponseSchema)),
              examples: {
                Response: {
                  value: {
                    status: 200,
                    instructionSetId: 9094,
                    instructionResults: [
                      {
                        status: 202,
                        instructionSetId: 9094,
                        instructionResult: {
                          clientInstructionId: 1012983,
                          instructionType: 'INTERNAL_CASH_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 45123654,
                        },
                      },
                      {
                        type: '/simple',
                        title: 'Business Error',
                        status: 422,
                        instructionSetId: 9094,
                        instructionResult: {
                          clientInstructionId: 1012983,
                          instructionType: 'INTERNAL_CASH_TRANSFER',
                          instructionStatus: 'PENDING',
                          instructionId: 45123654,
                          error: { errorCode: 'string', errorMessage: 'string' },
                        },
                      },
                      {
                        type: '/invalid-argument',
                        title: 'Bad Request',
                        status: 400,
                        detail: "Input is not a JSON Object or doesn't contain all expected fields",
                        invalidArguments: [
                          { field: 'instructionId', description: 'Missing required parameter' },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Returns a Problem detail instance representing a not found request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchInstructionSetResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionSetId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/instructions/:instructionId',
    describeRoute({
      tags: ['Account Management Banking'],
      summary: 'Get Status For InstructionId',
      description:
        'Retrieve status of request by instructionId<br><br>**Scope**: `instructions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getInstructions',
      responses: {
        '200': {
          description: 'Returns the status of an instruction.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    InstructionPollingResponseSchema,
                    InstructionResponseSchema,
                    QueryRecentInstructionResponseSchema,
                    DepositFundsPollingResponseSchema,
                    QueryIRAContributionsResponseSchema,
                  ]),
                ),
              ),
              examples: {
                'Polling Status Pending': {
                  value: {
                    status: 200,
                    instructionResult: {
                      clientInstructionId: 7008156,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'PENDING',
                      instructionId: 43092595,
                    },
                    instructionSetId: 2650,
                  },
                },
                'Polling Status Processed': {
                  value: {
                    status: 200,
                    instructionResult: {
                      clientInstructionId: 7008157,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43092596,
                    },
                    instructionSetId: 2651,
                  },
                },
                'Polling Status - Open Banking Instruction': {
                  value: {
                    status: 200,
                    instructionSetId: 924413,
                    instructionResult: {
                      ibReferenceId: 322257437,
                      clientInstructionId: 11111346,
                      instructionType: 'OPEN_BANKING_INSTRUCTION',
                      instructionStatus: 'PROCESSED',
                      instructionId: 703893229,
                      details: {
                        bankInstructionName: 'Starling(1111)',
                        type: 'DEBIT',
                        serviceProvider: 'PLAID',
                        currency: 'EUR',
                        bankRoutingNumber: 'MONGBFDFXXX',
                        bankAccountNumber: '*****1111',
                      },
                    },
                  },
                },
                'Polling Status - Withdrawal Instruction': {
                  value: {
                    status: 200,
                    instructionSetId: 929604,
                    instructionResult: {
                      ibReferenceId: 322374720,
                      clientInstructionId: 11111445,
                      instructionType: 'WITHDRAWAL_INSTRUCTION',
                      instructionStatus: 'PROCESSED',
                      instructionId: 704094343,
                      details: {
                        bankInstructionName: 'Starling - LVP',
                        type: 'CREDIT',
                        currency: 'GBP',
                        bankRoutingNumber: 'MONZGB2LXXX',
                        bankAccountNumber: '*****1111',
                      },
                    },
                  },
                },
                'Polling Status Query Recent Instruction': {
                  value: {
                    status: 200,
                    instructionSetId: 881283,
                    instructionResult: {
                      instructionHistory: {
                        historyMaxDepthNumberOfDays: 30,
                        historyMaxDepthNumberOfInstruction: 100000,
                        result: [
                          {
                            clientInstructionId: 13050537,
                            ibInstructionId: 703818364,
                            instructionType: 'COMPLEX_ASSET_TRANSFER',
                            requestDate: '2025-11-04T02:24:34-05',
                            status: 'PENDING',
                            instructionSetId: 880975,
                          },
                          {
                            clientInstructionId: 13050538,
                            ibInstructionId: 703818365,
                            instructionType: 'COMPLEX_ASSET_TRANSFER',
                            requestDate: '2025-11-04T02:24:34-05',
                            status: 'PENDING',
                            instructionSetId: 880975,
                          },
                          {
                            clientInstructionId: 13050345,
                            ibInstructionId: 703817905,
                            instructionType: 'COMPLEX_ASSET_TRANSFER',
                            requestDate: '2025-11-03T05:49:59-05',
                            status: 'PENDING',
                            instructionSetId: 880743,
                          },
                        ],
                      },
                      ibReferenceId: 0,
                      clientInstructionId: 13050607,
                      instructionType: 'QUERY_RECENT_INSTRUCTIONS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 703818683,
                    },
                  },
                },
                'Polling Status - Deposit Instruction': {
                  value: {
                    status: 200,
                    instructionSetId: 3673,
                    instructionResult: {
                      ibReferenceId: 166903389,
                      clientInstructionId: 1091115677,
                      instructionType: 'DEPOSIT',
                      instructionStatus: 'PROCESSED',
                      instructionId: 11177823,
                    },
                  },
                },
                'Polling Status - Deposit Instruction (Open Banking)': {
                  value: {
                    status: 200,
                    instructionSetId: 2481,
                    instructionResult: {
                      ibReferenceId: 322257437,
                      clientInstructionId: 7013051,
                      instructionType: 'DEPOSIT',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43092469,
                      depositDetails: {
                        currency: 'EUR',
                        amount: 100,
                        openBanking: {
                          serviceProvider: 'PLAID',
                          providerResponse: {
                            paymentId: 'payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a',
                            hostedlinkUrl:
                              'https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss',
                            linkToken: 'link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff',
                          },
                        },
                      },
                    },
                  },
                },
                'Polling Status - Query IRA Contributions': {
                  value: {
                    status: 200,
                    instructionSetId: 18642,
                    instructionResult: {
                      accountId: 'U68903',
                      year: '2003',
                      iraType: 'ROTH NEW',
                      contributions: [
                        {
                          maximumContributionLimit: 4000,
                          yearToDateContribution: 3500,
                          allowedContributionLimit: 500,
                        },
                      ],
                      ibReferenceId: 0,
                      clientInstructionId: 7013308,
                      instructionType: 'QUERY_IRA_CONTRIBUTIONS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43134476,
                    },
                  },
                },
                'Polling Status - Query IRA Contributions (SEP Accounts)': {
                  value: {
                    status: 200,
                    instructionSetId: 18640,
                    instructionResult: {
                      accountId: 'U1032333',
                      year: '2022',
                      iraType: 'SEP',
                      contributions: [
                        {
                          type: 'EMPLOYEE',
                          maximumContributionLimit: 7000,
                          yearToDateContribution: 0,
                        },
                        {
                          type: 'EMPLOYER',
                          maximumContributionLimit: 58000,
                          yearToDateContribution: 0,
                        },
                      ],
                      ibReferenceId: 0,
                      clientInstructionId: 7013306,
                      instructionType: 'QUERY_IRA_CONTRIBUTIONS',
                      instructionStatus: 'PROCESSED',
                      instructionId: 43134474,
                    },
                  },
                },
              },
            },
          },
        },
        '208': {
          description:
            'Client tried to reuse the same instructionId for more than one transaction. Returning the status for the first registered transaction under given instructionId (when there were no duplicates yet). Reconcile based on instructionSetId',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    status: 208,
                    instructionResult: {
                      clientInstructionId: 1013025,
                      instructionType: 'INTERNAL_CASH_TRANSFER',
                      instructionStatus: 'REJECTED',
                      instructionId: 43091799,
                      error: {
                        errorCode: 'CORRUPT_DATA_INVALID_ACCT',
                        errorMessage: 'Account U1 does not exist',
                      },
                    },
                    instructionSetId: 1686,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Returns a Problem detail instance representing a not found request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Not found',
                    status: 404,
                    detail:
                      'Funds & Banking: Could not get status for clientId: qatester, transactionId : 72308156',
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }),
          instructionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [-1988905739] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/participating-banks',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: 'Get Participating Banks',
      description:
        'Get list of banks which support banking connection with Interactive Brokers.<br><br>**Scope**: `enumerations.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listParticipatingBanks',
      responses: {
        '200': {
          description: 'Returns the list of participating banks.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetParticipatingListResponseSchema)),
              examples: {
                'Participating Banks': {
                  value: {
                    type: 'eDDA',
                    participatingBanks: [
                      {
                        institutionName: 'WELAB BANK LIMITED',
                        clearingCode: '390',
                        BIC: 'WEDIHKHHXXX',
                      },
                      {
                        institutionName: 'INDUSTRIAL AND COMMERCIAL BANK OF CHINA (ASIA) LIMITED',
                        clearingCode: '072',
                        BIC: 'UBHKHKHHXXX',
                      },
                      {
                        institutionName: 'FUSION BANK LIMITED',
                        clearingCode: '391',
                        BIC: 'IFFUHKHHXXX',
                      },
                      {
                        institutionName: 'CITIBANK (HONG KONG) LIMITED',
                        clearingCode: '250',
                        BIC: 'CITIHKAXXXX',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a not found request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchInstructionResponseSchema)),
              examples: {
                Response: {
                  value: {
                    type: '/simple',
                    title: 'Bad Request',
                    status: 400,
                    detail:
                      'Request path does not contain all expected fields, please consult provided documentation, escalate to IB contact if issue persists',
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Unable to process request due to an Internal Error. Please try again later.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'client-id': Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/requests',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: "Get Requests' Details By Timeframe",
      description:
        "Fetch Requests' Details By Timeframe<br><br>**Scope**: `accounts.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'listRequests',
      responses: {
        '200': {
          description: "Fetch Requests' Details By Timeframe",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestDetailsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestDetails: Schema.Struct({
            startDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            endDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            offset: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
            ),
            limit: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
            ),
            status: Schema.optionalKey(
              Schema.Literals([
                'N',
                'O',
                'P',
                'C',
                'A',
                'E',
                'F',
                'I',
                'J',
                'L',
                'M',
                'R',
                'W',
                'Q',
              ]),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/account',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction IDs For An Account',
      description:
        "Returns all restriction IDs for the given account. The account must be the caller's master account or a direct sub-account. Returns 403 for both unauthorized and non-existent accounts to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'getAccountRestrictions',
      responses: {
        '200': {
          description: 'Restriction IDs for the account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountRestrictionsResponseSchema)),
              examples: {
                withRestrictions: {
                  summary: 'Account with restrictions',
                  value: {
                    status: 'ok',
                    accountId: 'U1000000',
                    restrictionIds: [1001, 1002, 1003],
                  },
                },
                noRestrictions: {
                  summary: 'Account with no restrictions',
                  value: { status: 'ok', accountId: 'U1000000', restrictionIds: [] },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['U1000000'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/ids',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: "Get Restriction IDs Created By The Caller's Master Account",
      description:
        "Returns all restriction IDs created by the authenticated caller's own master account (or employer, in emp-track mode), same as the PTC portal's Restrictions page. Each entry includes a `byOperator` flag distinguishing IB(operator)-created restrictions from Client-created ones.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'getMasterRestrictionIds',
      responses: {
        '200': {
          description: "Restrictions created by the caller's master account.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MasterRestrictionsResponseSchema)),
              examples: {
                withRestrictions: {
                  summary: 'Master account with restrictions',
                  value: {
                    status: 'ok',
                    masterUserName: 'user1',
                    restrictions: [
                      { restrictionId: 1001, byOperator: false },
                      { restrictionId: 1002, byOperator: true },
                    ],
                  },
                },
                noRestrictions: {
                  summary: 'Master account with no restrictions',
                  value: { status: 'ok', masterUserName: 'user1', restrictions: [] },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalErrorResponse,
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/list',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get List Details',
      description:
        'Returns list metadata and instrument entries. The list must be owned by the caller. Returns 403 for both unauthorized and non-existent lists to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getListDetails',
      responses: {
        '200': {
          description: 'List metadata and entries.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDetailsResponseSchema)),
              examples: {
                issuerOrConidList: {
                  summary: 'ISSUERORCONID list with two ISSUER entries',
                  value: {
                    listId: 2001,
                    type: 'ISSUERORCONID',
                    name: 'My Issuer List',
                    description: null,
                    entries: [
                      {
                        id: 300001,
                        type: 'ISSUER',
                        createdAt: 1700000000000,
                        params: {
                          symbol: 'ISIN:US0000000000',
                          symboldesc:
                            'Bond, Example Corp - Ultimate Issuer: Example Corp, ISIN: US0000000000',
                          val: 'e0000001',
                        },
                      },
                      {
                        id: 300002,
                        type: 'ISSUER',
                        createdAt: 1700000000000,
                        params: {
                          symbol: 'ISIN:US0000000001',
                          symboldesc:
                            'Bond, Example Corp Subsidiary - Ultimate Issuer: Example Corp, ISIN: US0000000001',
                          val: 'e0000002',
                        },
                      },
                    ],
                    status: 'ok',
                  },
                },
                emptyList: {
                  summary: 'List with no entries',
                  value: {
                    listId: 2001,
                    type: 'SYMBOL',
                    name: 'My Symbol List',
                    description: null,
                    entries: [],
                    status: 'ok',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          listId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(2147483647n),
          ).annotate({ jsonSchemaExamples: [2001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/lists/ids',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: "Get List IDs Created By The Caller's Master Account",
      description:
        "Returns all list IDs created by the authenticated caller's own master account (or employer, in emp-track mode), same as the PTC portal's Lists page.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'getMasterListIds',
      responses: {
        '200': {
          description: "List IDs created by the caller's master account.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MasterListIdsResponseSchema)),
              examples: {
                withLists: {
                  summary: 'Master account with lists',
                  value: {
                    status: 'ok',
                    masterUserName: 'user1',
                    lists: [
                      { listId: 2001, byOperator: false },
                      { listId: 2002, byOperator: true },
                    ],
                  },
                },
                noLists: {
                  summary: 'Master account with no lists',
                  value: { status: 'ok', masterUserName: 'user1', lists: [] },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalErrorResponse,
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction Details',
      description:
        'Returns full details of a restriction including rules. The restriction must be owned by the caller. Returns 403 for both unauthorized and non-existent restrictions to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getRestrictionDetails',
      responses: {
        '200': {
          description: 'Full restriction details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestrictionDetailsResponseSchema)),
              examples: {
                withRule: {
                  summary: 'Restriction with one rule',
                  value: {
                    restrictionId: 1001,
                    name: 'My Restriction',
                    description: null,
                    message: null,
                    applicationType: 'Restrict',
                    usageType: 'Trading',
                    allowOnly: null,
                    matchAll: null,
                    isWhiteList: 'F',
                    rules: [
                      {
                        ruleId: 5001,
                        type: 'RESTRICTALLORDERS',
                        validityType: 'GTC',
                        params: [{ orderside: 'ALL' }],
                      },
                    ],
                    status: 'ok',
                  },
                },
                withTradeMonitoring: {
                  summary: 'Restriction with trade-monitoring',
                  value: {
                    restrictionId: 1002,
                    name: 'My TM Restriction',
                    description: null,
                    message: null,
                    applicationType: 'Restrict',
                    usageType: 'Monitor',
                    allowOnly: null,
                    matchAll: null,
                    isWhiteList: 'F',
                    rules: [],
                    tmFrequency: 'Daily',
                    tmFirstDate: 1700000000000,
                    status: 'ok',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          restrictionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).annotate({ jsonSchemaExamples: [1001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/restriction-scope',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction Scope',
      description:
        "Returns a restriction's scope (`Active For Family`, `Active Except`, `Active For Some`, or `Inactive`) and the account IDs relevant to that scope. `accountIds` is omitted for `Active For Family` and `Inactive` (implicit: all/no accounts). For `Active For Some`, `accountIds` is capped at a configurable limit (default 10000) with a `truncated` flag indicating whether more accounts exist beyond the cap. For `Active Except`, `accountIds` (the excluded accounts) is always returned in full, uncapped. The restriction must be owned by the caller's master account. Employee-track (`isEmpTrack=T`) callers are not supported.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`",
      operationId: 'getRestrictionScope',
      responses: {
        '200': {
          description: 'Restriction scope and relevant account IDs.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestrictionScopeResponseSchema)),
              examples: {
                family: {
                  summary: 'Active for family',
                  value: { status: 'ok', restrictionId: 1001, scope: 'Active For Family' },
                },
                except: {
                  summary: 'Active except',
                  value: {
                    status: 'ok',
                    restrictionId: 1002,
                    scope: 'Active Except',
                    accountIds: ['U1000001'],
                  },
                },
                some: {
                  summary: 'Active for some',
                  value: {
                    status: 'ok',
                    restrictionId: 1003,
                    scope: 'Active For Some',
                    accountIds: ['U1000000', 'U1000002'],
                    truncated: false,
                  },
                },
                inactive: {
                  summary: 'Inactive',
                  value: { status: 'ok', restrictionId: 1004, scope: 'Inactive' },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          restrictionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).annotate({ jsonSchemaExamples: [1001] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/restrictions/user',
    describeRoute({
      tags: ['PreTrade Compliance Restrictions'],
      summary: 'Get Restriction IDs For A User',
      description:
        'Returns all restriction IDs for the given username. The username must be the master user, a sub-user, or a user with trading access under the master account. Returns 403 for both unauthorized and non-existent users to prevent ID enumeration.<br><br>**Scope**: `restrictions.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getUserRestrictions',
      responses: {
        '200': {
          description: 'Restriction IDs for the user.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserRestrictionsResponseSchema)),
              examples: {
                masterUser: {
                  summary: 'Master user querying their own restrictions',
                  value: { status: 'ok', userName: 'user1', restrictionIds: [1001, 1002, 1003] },
                },
                subUser: {
                  summary: 'Master user querying a sub-user',
                  value: { status: 'ok', userName: 'user1-sub', restrictionIds: [1004, 1005] },
                },
                noRestrictions: {
                  summary: 'User with no restrictions',
                  value: { status: 'ok', userName: 'user1', restrictionIds: [] },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalErrorResponse,
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          masterUserName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          userName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user1'] }),
          isEmpTrack: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['T'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6ImNsaWVudC1r...',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/statements/available',
    describeRoute({
      tags: ['Account Management Reports'],
      summary: 'Fetch Available Daily, Monthly, And Annual Report Dates For An Account Id',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listStatementsAvailable',
      responses: {
        '200': {
          description: 'Returns a JSON object containing the available report dates.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAvailableStmtDatesResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '402': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedAccessResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-documents/available',
    describeRoute({
      tags: ['Account Management Reports'],
      summary:
        'Fetch List Of Available Tax Reports/forms/documents For A Specified Account And Tax Year',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listTaxDocumentsAvailable',
      responses: {
        '200': {
          description: 'Returns a JSON object containing the available report dates.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAvailableTaxFormsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '402': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedAccessResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }),
          year: Schema.String.annotate({ jsonSchemaExamples: ['2024'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/active-countries',
    describeRoute({
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Active Country List',
      description:
        'Returns the list of active countries eligible for tax voucher requests, including applicable fees and currencies<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getActiveCountryList',
      responses: {
        '200': {
          description: 'Country list returned successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CountrySchema))),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/dividends',
    describeRoute({
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Fetch Dividend Details',
      description:
        'Retrieves dividend details for the given customer account, year, and country.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'fetchDividends_1',
      responses: {
        '200': {
          description: 'List of dividends returned successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DividendDTOSchema))),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'OAuth2 verification failed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custAcctId: Schema.String,
          year: Schema.String,
          countryCode: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/years',
    describeRoute({
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Available Years',
      description:
        'Returns the list of tax years available for tax voucher requests<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getYears',
      responses: {
        '200': {
          description: 'Available years returned successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({ jsonSchemaExamples: [2023] }),
                  ),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/download',
    describeRoute({
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Download Tax Voucher File',
      description:
        'Downloads the tax voucher PDF file for the given tax voucher request ID.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'downloadFile',
      responses: {
        '200': {
          description: 'File downloaded successfully',
          content: { 'application/octet-stream': {} },
        },
        '401': {
          description: 'OAuth2 verification failed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Tax voucher file not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ requestPublicId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/tax-vouchers/:requestId/state',
    describeRoute({
      tags: ['Third Parties Tax Vouchers'],
      summary: 'Get Tax Voucher Request State',
      description:
        'Returns the current state of a tax voucher request by tax voucher request ID.<br><br>**Scope**: `tax-vouchers.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getCurrentState_1',
      responses: {
        '200': {
          description: 'Tax voucher state returned successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaxVoucherDTOSchema)),
            },
          },
        },
        '401': {
          description: 'OAuth2 verification failed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Tax voucher request not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ requestPublicId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/trade-confirmations/available',
    describeRoute({
      tags: ['Account Management Reports'],
      summary: 'Fetch List Of Available Trade Confirmation Dates, For A Specific Account Id',
      description:
        '<br>**Scope**: `statements.read` OR `reports.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'listTradeConfirmationsAvailable',
      responses: {
        '200': {
          description: 'Returns a JSON object containing the available user-traded dates.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetAvailableTradeConfirmationDatesResponseSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Returns a Problem detail instance representing a bad request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingRequiredParameterResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessTokenResponseSchema)),
            },
          },
        },
        '402': {
          description: 'Returns a Problem detail instance representing an unauthorized request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedAccessResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns a Problem detail instance representing a forbidden request.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientScopeResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Returns a Problem detail instance representing an internal server error.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['UXXXX'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['Bearer eyJ0eXAiOiJKV1...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gw/api/v1/validations/usernames/:username',
    describeRoute({
      tags: ['Account Management Utilities'],
      summary: 'Verify User Availability',
      description:
        'Verify whether user is valid and available<br><br>**Scope**: `accounts.read` OR `validations.read`<br>**Security Policy**: `HTTPS`',
      operationId: 'getValidationsUsernames',
      responses: {
        '200': {
          description: 'Verify whether user is valid and available',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserNameAvailableResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Returns error description representing bad request',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Returns error description representing access issue',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
        },
        '500': {
          description: 'Returns error description representing internal server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailResponseSchema)),
            },
          },
        },
      },
      security: [{ oauth2Bearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
