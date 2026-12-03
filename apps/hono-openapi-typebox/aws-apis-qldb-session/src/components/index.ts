import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const SessionTokenSchema = Type.String({
  ref: 'SessionToken',
  pattern: '^[A-Za-z-0-9+/=]+$',
  minLength: 4,
  maxLength: 1024,
})

export type SessionToken = Static<typeof SessionTokenSchema>

export const ProcessingTimeMillisecondsSchema = Type.Integer({ ref: 'ProcessingTimeMilliseconds' })

export type ProcessingTimeMilliseconds = Static<typeof ProcessingTimeMillisecondsSchema>

export const TimingInformationSchema = Type.Object(
  {
    ProcessingTimeMilliseconds: Type.Optional(
      Type.Intersect([
        ProcessingTimeMillisecondsSchema,
        Type.Any({
          description:
            'The amount of time that QLDB spent on processing the command, measured in milliseconds.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimingInformation',
    description:
      'Contains server-side performance information for a command. Amazon QLDB captures timing information between the times when it receives the request and when it sends the corresponding response.',
  },
)

export type TimingInformation = Static<typeof TimingInformationSchema>

export const StartSessionResultSchema = Type.Object(
  {
    SessionToken: Type.Optional(
      Type.Intersect([
        SessionTokenSchema,
        Type.Any({
          description:
            'Session token of the started session. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
        }),
      ]),
    ),
    TimingInformation: Type.Optional(
      Type.Intersect([
        TimingInformationSchema,
        Type.Any({ description: 'Contains server-side performance information for the command.' }),
      ]),
    ),
  },
  { ref: 'StartSessionResult', description: 'Contains the details of the started session.' },
)

export type StartSessionResult = Static<typeof StartSessionResultSchema>

export const TransactionIdSchema = Type.String({
  ref: 'TransactionId',
  pattern: '^[A-Za-z-0-9]+$',
  minLength: 22,
  maxLength: 22,
})

export type TransactionId = Static<typeof TransactionIdSchema>

export const StartTransactionResultSchema = Type.Object(
  {
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdSchema,
        Type.Any({ description: 'The transaction ID of the started transaction.' }),
      ]),
    ),
    TimingInformation: Type.Optional(
      Type.Intersect([
        TimingInformationSchema,
        Type.Any({ description: 'Contains server-side performance information for the command.' }),
      ]),
    ),
  },
  {
    ref: 'StartTransactionResult',
    description: 'Contains the details of the started transaction.',
  },
)

export type StartTransactionResult = Static<typeof StartTransactionResultSchema>

export const EndSessionResultSchema = Type.Object(
  {
    TimingInformation: Type.Optional(
      Type.Intersect([
        TimingInformationSchema,
        Type.Any({ description: 'Contains server-side performance information for the command.' }),
      ]),
    ),
  },
  { ref: 'EndSessionResult', description: 'Contains the details of the ended session.' },
)

export type EndSessionResult = Static<typeof EndSessionResultSchema>

export const CommitDigestSchema = Type.String({ ref: 'CommitDigest' })

export type CommitDigest = Static<typeof CommitDigestSchema>

export const ReadIOsSchema = Type.Integer({ ref: 'ReadIOs' })

export type ReadIOs = Static<typeof ReadIOsSchema>

export const WriteIOsSchema = Type.Integer({ ref: 'WriteIOs' })

export type WriteIOs = Static<typeof WriteIOsSchema>

export const IOUsageSchema = Type.Object(
  {
    ReadIOs: Type.Optional(
      Type.Intersect([
        ReadIOsSchema,
        Type.Any({ description: 'The number of read I/O requests that the command made.' }),
      ]),
    ),
    WriteIOs: Type.Optional(
      Type.Intersect([
        WriteIOsSchema,
        Type.Any({ description: 'The number of write I/O requests that the command made.' }),
      ]),
    ),
  },
  { ref: 'IOUsage', description: 'Contains I/O usage metrics for a command that was invoked.' },
)

export type IOUsage = Static<typeof IOUsageSchema>

export const CommitTransactionResultSchema = Type.Object(
  {
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdSchema,
        Type.Any({ description: 'The transaction ID of the committed transaction.' }),
      ]),
    ),
    CommitDigest: Type.Optional(
      Type.Intersect([
        CommitDigestSchema,
        Type.Any({ description: 'The commit digest of the committed transaction.' }),
      ]),
    ),
    TimingInformation: Type.Optional(
      Type.Intersect([
        TimingInformationSchema,
        Type.Any({ description: 'Contains server-side performance information for the command.' }),
      ]),
    ),
    ConsumedIOs: Type.Optional(
      Type.Intersect([
        IOUsageSchema,
        Type.Any({
          description: 'Contains metrics about the number of I/O requests that were consumed.',
        }),
      ]),
    ),
  },
  {
    ref: 'CommitTransactionResult',
    description: 'Contains the details of the committed transaction.',
  },
)

export type CommitTransactionResult = Static<typeof CommitTransactionResultSchema>

export const AbortTransactionResultSchema = Type.Object(
  {
    TimingInformation: Type.Optional(
      Type.Intersect([
        TimingInformationSchema,
        Type.Any({ description: 'Contains server-side performance information for the command.' }),
      ]),
    ),
  },
  {
    ref: 'AbortTransactionResult',
    description: 'Contains the details of the aborted transaction.',
  },
)

export type AbortTransactionResult = Static<typeof AbortTransactionResultSchema>

export const IonBinarySchema = Type.String({ ref: 'IonBinary', minLength: 1, maxLength: 131072 })

export type IonBinary = Static<typeof IonBinarySchema>

export const IonTextSchema = Type.String({ ref: 'IonText', minLength: 1, maxLength: 1048576 })

export type IonText = Static<typeof IonTextSchema>

export const ValueHolderSchema = Type.Object(
  {
    IonBinary: Type.Optional(
      Type.Intersect([
        IonBinarySchema,
        Type.Any({
          description:
            'An Amazon Ion binary value contained in a <code>ValueHolder</code> structure.',
        }),
      ]),
    ),
    IonText: Type.Optional(
      Type.Intersect([
        IonTextSchema,
        Type.Any({
          description:
            'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
        }),
      ]),
    ),
  },
  {
    ref: 'ValueHolder',
    description: 'A structure that can contain a value in multiple encoding formats.',
  },
)

export type ValueHolder = Static<typeof ValueHolderSchema>

export const ValueHoldersSchema = Type.Array(ValueHolderSchema, { ref: 'ValueHolders' })

export type ValueHolders = Static<typeof ValueHoldersSchema>

export const PageTokenSchema = Type.String({
  ref: 'PageToken',
  pattern: '^[A-Za-z-0-9+/=]+$',
  minLength: 4,
  maxLength: 1024,
})

export type PageToken = Static<typeof PageTokenSchema>

export const PageSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ValueHoldersSchema,
        Type.Any({ description: 'A structure that contains values in multiple encoding formats.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([PageTokenSchema, Type.Any({ description: 'The token of the next page.' })]),
    ),
  },
  { ref: 'Page', description: 'Contains details of the fetched page.' },
)

export type Page = Static<typeof PageSchema>

export const ExecuteStatementResultSchema = Type.Object(
  {
    FirstPage: Type.Optional(
      Type.Intersect([
        PageSchema,
        Type.Any({ description: 'Contains the details of the first fetched page.' }),
      ]),
    ),
    TimingInformation: Type.Optional(
      Type.Intersect([
        TimingInformationSchema,
        Type.Any({ description: 'Contains server-side performance information for the command.' }),
      ]),
    ),
    ConsumedIOs: Type.Optional(
      Type.Intersect([
        IOUsageSchema,
        Type.Any({
          description: 'Contains metrics about the number of I/O requests that were consumed.',
        }),
      ]),
    ),
  },
  { ref: 'ExecuteStatementResult', description: 'Contains the details of the executed statement.' },
)

export type ExecuteStatementResult = Static<typeof ExecuteStatementResultSchema>

export const FetchPageResultSchema = Type.Object(
  {
    Page: Type.Optional(
      Type.Intersect([
        PageSchema,
        Type.Any({ description: 'Contains details of the fetched page.' }),
      ]),
    ),
    TimingInformation: Type.Optional(
      Type.Intersect([
        TimingInformationSchema,
        Type.Any({ description: 'Contains server-side performance information for the command.' }),
      ]),
    ),
    ConsumedIOs: Type.Optional(
      Type.Intersect([
        IOUsageSchema,
        Type.Any({
          description: 'Contains metrics about the number of I/O requests that were consumed.',
        }),
      ]),
    ),
  },
  { ref: 'FetchPageResult', description: 'Contains the page that was fetched.' },
)

export type FetchPageResult = Static<typeof FetchPageResultSchema>

export const SendCommandResultSchema = Type.Object(
  {
    StartSession: Type.Optional(
      Type.Intersect([
        StartSessionResultSchema,
        Type.Any({
          description:
            'Contains the details of the started session that includes a session token. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
        }),
      ]),
    ),
    StartTransaction: Type.Optional(
      Type.Intersect([
        StartTransactionResultSchema,
        Type.Any({ description: 'Contains the details of the started transaction.' }),
      ]),
    ),
    EndSession: Type.Optional(
      Type.Intersect([
        EndSessionResultSchema,
        Type.Any({ description: 'Contains the details of the ended session.' }),
      ]),
    ),
    CommitTransaction: Type.Optional(
      Type.Intersect([
        CommitTransactionResultSchema,
        Type.Any({ description: 'Contains the details of the committed transaction.' }),
      ]),
    ),
    AbortTransaction: Type.Optional(
      Type.Intersect([
        AbortTransactionResultSchema,
        Type.Any({ description: 'Contains the details of the aborted transaction.' }),
      ]),
    ),
    ExecuteStatement: Type.Optional(
      Type.Intersect([
        ExecuteStatementResultSchema,
        Type.Any({ description: 'Contains the details of the executed statement.' }),
      ]),
    ),
    FetchPage: Type.Optional(
      Type.Intersect([
        FetchPageResultSchema,
        Type.Any({ description: 'Contains the details of the fetched page.' }),
      ]),
    ),
  },
  { ref: 'SendCommandResult' },
)

export type SendCommandResult = Static<typeof SendCommandResultSchema>

export const LedgerNameSchema = Type.String({
  ref: 'LedgerName',
  pattern: '(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$',
  minLength: 1,
  maxLength: 32,
})

export type LedgerName = Static<typeof LedgerNameSchema>

export const StartSessionRequestSchema = Type.Object(
  {
    LedgerName: Type.Intersect([
      LedgerNameSchema,
      Type.Any({ description: 'The name of the ledger to start a new session against.' }),
    ]),
  },
  { ref: 'StartSessionRequest', description: 'Specifies a request to start a new session.' },
)

export type StartSessionRequest = Static<typeof StartSessionRequestSchema>

export const StartTransactionRequestSchema = Type.Object(
  {},
  { ref: 'StartTransactionRequest', description: 'Specifies a request to start a transaction.' },
)

export type StartTransactionRequest = Static<typeof StartTransactionRequestSchema>

export const EndSessionRequestSchema = Type.Object(
  {},
  { ref: 'EndSessionRequest', description: 'Specifies a request to end the session.' },
)

export type EndSessionRequest = Static<typeof EndSessionRequestSchema>

export const CommitTransactionRequestSchema = Type.Object(
  {
    TransactionId: Type.Intersect([
      TransactionIdSchema,
      Type.Any({ description: 'Specifies the transaction ID of the transaction to commit.' }),
    ]),
    CommitDigest: Type.Intersect([
      CommitDigestSchema,
      Type.Any({
        description:
          '<p>Specifies the commit digest for the transaction to commit. For every active transaction, the commit digest must be passed. QLDB validates <code>CommitDigest</code> and rejects the commit with an error if the digest computed on the client does not match the digest computed by QLDB.</p> <p>The purpose of the <code>CommitDigest</code> parameter is to ensure that QLDB commits a transaction if and only if the server has processed the exact set of statements sent by the client, in the same order that client sent them, and with no duplicates.</p>',
      }),
    ]),
  },
  {
    ref: 'CommitTransactionRequest',
    description: 'Contains the details of the transaction to commit.',
  },
)

export type CommitTransactionRequest = Static<typeof CommitTransactionRequestSchema>

export const AbortTransactionRequestSchema = Type.Object(
  {},
  {
    ref: 'AbortTransactionRequest',
    description: 'Contains the details of the transaction to abort.',
  },
)

export type AbortTransactionRequest = Static<typeof AbortTransactionRequestSchema>

export const StatementSchema = Type.String({ ref: 'Statement', minLength: 1, maxLength: 100000 })

export type Statement = Static<typeof StatementSchema>

export const StatementParametersSchema = Type.Array(ValueHolderSchema, {
  ref: 'StatementParameters',
})

export type StatementParameters = Static<typeof StatementParametersSchema>

export const ExecuteStatementRequestSchema = Type.Object(
  {
    TransactionId: Type.Intersect([
      TransactionIdSchema,
      Type.Any({ description: 'Specifies the transaction ID of the request.' }),
    ]),
    Statement: Type.Intersect([
      StatementSchema,
      Type.Any({ description: 'Specifies the statement of the request.' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        StatementParametersSchema,
        Type.Any({
          description: 'Specifies the parameters for the parameterized statement in the request.',
        }),
      ]),
    ),
  },
  { ref: 'ExecuteStatementRequest', description: 'Specifies a request to execute a statement.' },
)

export type ExecuteStatementRequest = Static<typeof ExecuteStatementRequestSchema>

export const FetchPageRequestSchema = Type.Object(
  {
    TransactionId: Type.Intersect([
      TransactionIdSchema,
      Type.Any({ description: 'Specifies the transaction ID of the page to be fetched.' }),
    ]),
    NextPageToken: Type.Intersect([
      PageTokenSchema,
      Type.Any({ description: 'Specifies the next page token of the page to be fetched.' }),
    ]),
  },
  { ref: 'FetchPageRequest', description: 'Specifies the details of the page to be fetched.' },
)

export type FetchPageRequest = Static<typeof FetchPageRequestSchema>

export const SendCommandRequestSchema = Type.Object(
  {
    SessionToken: Type.Optional(
      Type.Intersect([
        SessionTokenSchema,
        Type.Any({
          description:
            '<p>Specifies the session token for the current command. A session token is constant throughout the life of the session.</p> <p>To obtain a session token, run the <code>StartSession</code> command. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.</p>',
        }),
      ]),
    ),
    StartSession: Type.Optional(
      Type.Intersect([
        StartSessionRequestSchema,
        Type.Any({
          description:
            'Command to start a new session. A session token is obtained as part of the response.',
        }),
      ]),
    ),
    StartTransaction: Type.Optional(
      Type.Intersect([
        StartTransactionRequestSchema,
        Type.Any({ description: 'Command to start a new transaction.' }),
      ]),
    ),
    EndSession: Type.Optional(
      Type.Intersect([
        EndSessionRequestSchema,
        Type.Any({ description: 'Command to end the current session.' }),
      ]),
    ),
    CommitTransaction: Type.Optional(
      Type.Intersect([
        CommitTransactionRequestSchema,
        Type.Any({ description: 'Command to commit the specified transaction.' }),
      ]),
    ),
    AbortTransaction: Type.Optional(
      Type.Intersect([
        AbortTransactionRequestSchema,
        Type.Any({ description: 'Command to abort the current transaction.' }),
      ]),
    ),
    ExecuteStatement: Type.Optional(
      Type.Intersect([
        ExecuteStatementRequestSchema,
        Type.Any({ description: 'Command to execute a statement in the specified transaction.' }),
      ]),
    ),
    FetchPage: Type.Optional(
      Type.Intersect([
        FetchPageRequestSchema,
        Type.Any({ description: 'Command to fetch a page.' }),
      ]),
    ),
  },
  { ref: 'SendCommandRequest' },
)

export type SendCommandRequest = Static<typeof SendCommandRequestSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InvalidSessionExceptionSchema = Type.Any({ ref: 'InvalidSessionException' })

export type InvalidSessionException = Static<typeof InvalidSessionExceptionSchema>

export const OccConflictExceptionSchema = Type.Any({ ref: 'OccConflictException' })

export type OccConflictException = Static<typeof OccConflictExceptionSchema>

export const RateExceededExceptionSchema = Type.Any({ ref: 'RateExceededException' })

export type RateExceededException = Static<typeof RateExceededExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CapacityExceededExceptionSchema = Type.Any({ ref: 'CapacityExceededException' })

export type CapacityExceededException = Static<typeof CapacityExceededExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
