import { t } from 'elysia'

export const SessionTokenSchema = t.String({
  pattern: '^[A-Za-z-0-9+/=]+$',
  minLength: 4,
  maxLength: 1024,
})

export const ProcessingTimeMillisecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const TimingInformationSchema = t.Object(
  {
    ProcessingTimeMilliseconds: t.Optional(
      t.Intersect([ProcessingTimeMillisecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains server-side performance information for a command. Amazon QLDB captures timing information between the times when it receives the request and when it sends the corresponding response.',
  },
)

export const StartSessionResultSchema = t.Object(
  {
    SessionToken: t.Optional(t.Intersect([SessionTokenSchema, t.Unknown()])),
    TimingInformation: t.Optional(t.Intersect([TimingInformationSchema, t.Unknown()])),
  },
  { description: 'Contains the details of the started session.' },
)

export const TransactionIdSchema = t.String({
  pattern: '^[A-Za-z-0-9]+$',
  minLength: 22,
  maxLength: 22,
})

export const StartTransactionResultSchema = t.Object(
  {
    TransactionId: t.Optional(t.Intersect([TransactionIdSchema, t.Unknown()])),
    TimingInformation: t.Optional(t.Intersect([TimingInformationSchema, t.Unknown()])),
  },
  { description: 'Contains the details of the started transaction.' },
)

export const EndSessionResultSchema = t.Object(
  { TimingInformation: t.Optional(t.Intersect([TimingInformationSchema, t.Unknown()])) },
  { description: 'Contains the details of the ended session.' },
)

export const CommitDigestSchema = t.String()

export const ReadIOsSchema = t.Integer({ maximum: 9007199254740991 })

export const WriteIOsSchema = t.Integer({ maximum: 9007199254740991 })

export const IOUsageSchema = t.Object(
  {
    ReadIOs: t.Optional(t.Intersect([ReadIOsSchema, t.Unknown()])),
    WriteIOs: t.Optional(t.Intersect([WriteIOsSchema, t.Unknown()])),
  },
  { description: 'Contains I/O usage metrics for a command that was invoked.' },
)

export const CommitTransactionResultSchema = t.Object(
  {
    TransactionId: t.Optional(t.Intersect([TransactionIdSchema, t.Unknown()])),
    CommitDigest: t.Optional(t.Intersect([CommitDigestSchema, t.Unknown()])),
    TimingInformation: t.Optional(t.Intersect([TimingInformationSchema, t.Unknown()])),
    ConsumedIOs: t.Optional(t.Intersect([IOUsageSchema, t.Unknown()])),
  },
  { description: 'Contains the details of the committed transaction.' },
)

export const AbortTransactionResultSchema = t.Object(
  { TimingInformation: t.Optional(t.Intersect([TimingInformationSchema, t.Unknown()])) },
  { description: 'Contains the details of the aborted transaction.' },
)

export const IonBinarySchema = t.String({ minLength: 1, maxLength: 131072 })

export const IonTextSchema = t.String({ minLength: 1, maxLength: 1048576 })

export const ValueHolderSchema = t.Object(
  {
    IonBinary: t.Optional(t.Intersect([IonBinarySchema, t.Unknown()])),
    IonText: t.Optional(t.Intersect([IonTextSchema, t.Unknown()])),
  },
  { description: 'A structure that can contain a value in multiple encoding formats.' },
)

export const ValueHoldersSchema = t.Array(ValueHolderSchema)

export const PageTokenSchema = t.String({
  pattern: '^[A-Za-z-0-9+/=]+$',
  minLength: 4,
  maxLength: 1024,
})

export const PageSchema = t.Object(
  {
    Values: t.Optional(t.Intersect([ValueHoldersSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { description: 'Contains details of the fetched page.' },
)

export const ExecuteStatementResultSchema = t.Object(
  {
    FirstPage: t.Optional(t.Intersect([PageSchema, t.Unknown()])),
    TimingInformation: t.Optional(t.Intersect([TimingInformationSchema, t.Unknown()])),
    ConsumedIOs: t.Optional(t.Intersect([IOUsageSchema, t.Unknown()])),
  },
  { description: 'Contains the details of the executed statement.' },
)

export const FetchPageResultSchema = t.Object(
  {
    Page: t.Optional(t.Intersect([PageSchema, t.Unknown()])),
    TimingInformation: t.Optional(t.Intersect([TimingInformationSchema, t.Unknown()])),
    ConsumedIOs: t.Optional(t.Intersect([IOUsageSchema, t.Unknown()])),
  },
  { description: 'Contains the page that was fetched.' },
)

export const SendCommandResultSchema = t.Object({
  StartSession: t.Optional(t.Intersect([StartSessionResultSchema, t.Unknown()])),
  StartTransaction: t.Optional(t.Intersect([StartTransactionResultSchema, t.Unknown()])),
  EndSession: t.Optional(t.Intersect([EndSessionResultSchema, t.Unknown()])),
  CommitTransaction: t.Optional(t.Intersect([CommitTransactionResultSchema, t.Unknown()])),
  AbortTransaction: t.Optional(t.Intersect([AbortTransactionResultSchema, t.Unknown()])),
  ExecuteStatement: t.Optional(t.Intersect([ExecuteStatementResultSchema, t.Unknown()])),
  FetchPage: t.Optional(t.Intersect([FetchPageResultSchema, t.Unknown()])),
})

export const LedgerNameSchema = t.String({
  pattern: '(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$',
  minLength: 1,
  maxLength: 32,
})

export const StartSessionRequestSchema = t.Object(
  { LedgerName: t.Intersect([LedgerNameSchema, t.Unknown()]) },
  { description: 'Specifies a request to start a new session.' },
)

export const StartTransactionRequestSchema = t.Object(
  {},
  { description: 'Specifies a request to start a transaction.' },
)

export const EndSessionRequestSchema = t.Object(
  {},
  { description: 'Specifies a request to end the session.' },
)

export const CommitTransactionRequestSchema = t.Object(
  {
    TransactionId: t.Intersect([TransactionIdSchema, t.Unknown()]),
    CommitDigest: t.Intersect([CommitDigestSchema, t.Unknown()]),
  },
  { description: 'Contains the details of the transaction to commit.' },
)

export const AbortTransactionRequestSchema = t.Object(
  {},
  { description: 'Contains the details of the transaction to abort.' },
)

export const StatementSchema = t.String({ minLength: 1, maxLength: 100000 })

export const StatementParametersSchema = t.Array(ValueHolderSchema)

export const ExecuteStatementRequestSchema = t.Object(
  {
    TransactionId: t.Intersect([TransactionIdSchema, t.Unknown()]),
    Statement: t.Intersect([StatementSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([StatementParametersSchema, t.Unknown()])),
  },
  { description: 'Specifies a request to execute a statement.' },
)

export const FetchPageRequestSchema = t.Object(
  {
    TransactionId: t.Intersect([TransactionIdSchema, t.Unknown()]),
    NextPageToken: t.Intersect([PageTokenSchema, t.Unknown()]),
  },
  { description: 'Specifies the details of the page to be fetched.' },
)

export const SendCommandRequestSchema = t.Object(
  {
    SessionToken: t.Optional(t.Intersect([SessionTokenSchema, t.Unknown()])),
    StartSession: t.Optional(t.Intersect([StartSessionRequestSchema, t.Unknown()])),
    StartTransaction: t.Optional(t.Intersect([StartTransactionRequestSchema, t.Unknown()])),
    EndSession: t.Optional(t.Intersect([EndSessionRequestSchema, t.Unknown()])),
    CommitTransaction: t.Optional(t.Intersect([CommitTransactionRequestSchema, t.Unknown()])),
    AbortTransaction: t.Optional(t.Intersect([AbortTransactionRequestSchema, t.Unknown()])),
    ExecuteStatement: t.Optional(t.Intersect([ExecuteStatementRequestSchema, t.Unknown()])),
    FetchPage: t.Optional(t.Intersect([FetchPageRequestSchema, t.Unknown()])),
  },
  { title: 'SendCommandRequest' },
)

export const BadRequestExceptionSchema = t.Unknown()

export const InvalidSessionExceptionSchema = t.Unknown()

export const OccConflictExceptionSchema = t.Unknown()

export const RateExceededExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const CapacityExceededExceptionSchema = t.Unknown()
