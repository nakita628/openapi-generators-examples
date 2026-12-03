import { Type, type Static } from 'typebox'

export const SessionTokenSchema = Type.String({
  pattern: '^[A-Za-z-0-9+/=]+$',
  minLength: 4,
  maxLength: 1024,
})

export type SessionToken = Static<typeof SessionTokenSchema>

export const ProcessingTimeMillisecondsSchema = Type.Integer()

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
  { description: 'Contains the details of the started session.' },
)

export type StartSessionResult = Static<typeof StartSessionResultSchema>

export const TransactionIdSchema = Type.String({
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
  { description: 'Contains the details of the started transaction.' },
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
  { description: 'Contains the details of the ended session.' },
)

export type EndSessionResult = Static<typeof EndSessionResultSchema>

export const CommitDigestSchema = Type.String()

export type CommitDigest = Static<typeof CommitDigestSchema>

export const ReadIOsSchema = Type.Integer()

export type ReadIOs = Static<typeof ReadIOsSchema>

export const WriteIOsSchema = Type.Integer()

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
  { description: 'Contains I/O usage metrics for a command that was invoked.' },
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
  { description: 'Contains the details of the committed transaction.' },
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
  { description: 'Contains the details of the aborted transaction.' },
)

export type AbortTransactionResult = Static<typeof AbortTransactionResultSchema>

export const IonBinarySchema = Type.String({ minLength: 1, maxLength: 131072 })

export type IonBinary = Static<typeof IonBinarySchema>

export const IonTextSchema = Type.String({ minLength: 1, maxLength: 1048576 })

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
  { description: 'A structure that can contain a value in multiple encoding formats.' },
)

export type ValueHolder = Static<typeof ValueHolderSchema>

export const ValueHoldersSchema = Type.Array(ValueHolderSchema)

export type ValueHolders = Static<typeof ValueHoldersSchema>

export const PageTokenSchema = Type.String({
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
  { description: 'Contains details of the fetched page.' },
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
  { description: 'Contains the details of the executed statement.' },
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
  { description: 'Contains the page that was fetched.' },
)

export type FetchPageResult = Static<typeof FetchPageResultSchema>

export const SendCommandResultSchema = Type.Object({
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
})

export type SendCommandResult = Static<typeof SendCommandResultSchema>

export const LedgerNameSchema = Type.String({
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
  { description: 'Specifies a request to start a new session.' },
)

export type StartSessionRequest = Static<typeof StartSessionRequestSchema>

export const StartTransactionRequestSchema = Type.Object(
  {},
  { description: 'Specifies a request to start a transaction.' },
)

export type StartTransactionRequest = Static<typeof StartTransactionRequestSchema>

export const EndSessionRequestSchema = Type.Object(
  {},
  { description: 'Specifies a request to end the session.' },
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
  { description: 'Contains the details of the transaction to commit.' },
)

export type CommitTransactionRequest = Static<typeof CommitTransactionRequestSchema>

export const AbortTransactionRequestSchema = Type.Object(
  {},
  { description: 'Contains the details of the transaction to abort.' },
)

export type AbortTransactionRequest = Static<typeof AbortTransactionRequestSchema>

export const StatementSchema = Type.String({ minLength: 1, maxLength: 100000 })

export type Statement = Static<typeof StatementSchema>

export const StatementParametersSchema = Type.Array(ValueHolderSchema)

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
  { description: 'Specifies a request to execute a statement.' },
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
  { description: 'Specifies the details of the page to be fetched.' },
)

export type FetchPageRequest = Static<typeof FetchPageRequestSchema>

export const SendCommandRequestSchema = Type.Object({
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
    Type.Intersect([FetchPageRequestSchema, Type.Any({ description: 'Command to fetch a page.' })]),
  ),
})

export type SendCommandRequest = Static<typeof SendCommandRequestSchema>

export const BadRequestExceptionSchema = Type.Any()

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InvalidSessionExceptionSchema = Type.Any()

export type InvalidSessionException = Static<typeof InvalidSessionExceptionSchema>

export const OccConflictExceptionSchema = Type.Any()

export type OccConflictException = Static<typeof OccConflictExceptionSchema>

export const RateExceededExceptionSchema = Type.Any()

export type RateExceededException = Static<typeof RateExceededExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CapacityExceededExceptionSchema = Type.Any()

export type CapacityExceededException = Static<typeof CapacityExceededExceptionSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
