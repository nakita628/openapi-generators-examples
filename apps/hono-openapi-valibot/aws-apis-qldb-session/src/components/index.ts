import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SessionTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z-0-9+\/=]+$/), v.minCodePoints(4), v.maxCodePoints(1024)),
  v.metadata({ ref: 'SessionToken' }),
)

export type SessionToken = v.InferOutput<typeof SessionTokenSchema>

export const ProcessingTimeMillisecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ProcessingTimeMilliseconds' }),
)

export type ProcessingTimeMilliseconds = v.InferOutput<typeof ProcessingTimeMillisecondsSchema>

export const TimingInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProcessingTimeMilliseconds: v.intersect([
          ProcessingTimeMillisecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time that QLDB spent on processing the command, measured in milliseconds.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains server-side performance information for a command. Amazon QLDB captures timing information between the times when it receives the request and when it sends the corresponding response.',
    ),
  ),
  v.metadata({ ref: 'TimingInformation' }),
)

export type TimingInformation = v.InferOutput<typeof TimingInformationSchema>

export const StartSessionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SessionToken: v.intersect([
          SessionTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Session token of the started session. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
            ),
          ),
        ]),
        TimingInformation: v.intersect([
          TimingInformationSchema,
          v.pipe(
            v.any(),
            v.description('Contains server-side performance information for the command.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the details of the started session.'),
  ),
  v.metadata({ ref: 'StartSessionResult' }),
)

export type StartSessionResult = v.InferOutput<typeof StartSessionResultSchema>

export const TransactionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z-0-9]+$/), v.codePoints(22)),
  v.metadata({ ref: 'TransactionId' }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const StartTransactionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransactionId: v.intersect([
          TransactionIdSchema,
          v.pipe(v.any(), v.description('The transaction ID of the started transaction.')),
        ]),
        TimingInformation: v.intersect([
          TimingInformationSchema,
          v.pipe(
            v.any(),
            v.description('Contains server-side performance information for the command.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the details of the started transaction.'),
  ),
  v.metadata({ ref: 'StartTransactionResult' }),
)

export type StartTransactionResult = v.InferOutput<typeof StartTransactionResultSchema>

export const EndSessionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimingInformation: v.intersect([
          TimingInformationSchema,
          v.pipe(
            v.any(),
            v.description('Contains server-side performance information for the command.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the details of the ended session.'),
  ),
  v.metadata({ ref: 'EndSessionResult' }),
)

export type EndSessionResult = v.InferOutput<typeof EndSessionResultSchema>

export const CommitDigestSchema = v.pipe(v.string(), v.metadata({ ref: 'CommitDigest' }))

export type CommitDigest = v.InferOutput<typeof CommitDigestSchema>

export const ReadIOsSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'ReadIOs' }))

export type ReadIOs = v.InferOutput<typeof ReadIOsSchema>

export const WriteIOsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'WriteIOs' }),
)

export type WriteIOs = v.InferOutput<typeof WriteIOsSchema>

export const IOUsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReadIOs: v.intersect([
          ReadIOsSchema,
          v.pipe(v.any(), v.description('The number of read I/O requests that the command made.')),
        ]),
        WriteIOs: v.intersect([
          WriteIOsSchema,
          v.pipe(v.any(), v.description('The number of write I/O requests that the command made.')),
        ]),
      }),
    ),
    v.description('Contains I/O usage metrics for a command that was invoked.'),
  ),
  v.metadata({ ref: 'IOUsage' }),
)

export type IOUsage = v.InferOutput<typeof IOUsageSchema>

export const CommitTransactionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TransactionId: v.intersect([
          TransactionIdSchema,
          v.pipe(v.any(), v.description('The transaction ID of the committed transaction.')),
        ]),
        CommitDigest: v.intersect([
          CommitDigestSchema,
          v.pipe(v.any(), v.description('The commit digest of the committed transaction.')),
        ]),
        TimingInformation: v.intersect([
          TimingInformationSchema,
          v.pipe(
            v.any(),
            v.description('Contains server-side performance information for the command.'),
          ),
        ]),
        ConsumedIOs: v.intersect([
          IOUsageSchema,
          v.pipe(
            v.any(),
            v.description('Contains metrics about the number of I/O requests that were consumed.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the details of the committed transaction.'),
  ),
  v.metadata({ ref: 'CommitTransactionResult' }),
)

export type CommitTransactionResult = v.InferOutput<typeof CommitTransactionResultSchema>

export const AbortTransactionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimingInformation: v.intersect([
          TimingInformationSchema,
          v.pipe(
            v.any(),
            v.description('Contains server-side performance information for the command.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the details of the aborted transaction.'),
  ),
  v.metadata({ ref: 'AbortTransactionResult' }),
)

export type AbortTransactionResult = v.InferOutput<typeof AbortTransactionResultSchema>

export const IonBinarySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(131072)),
  v.metadata({ ref: 'IonBinary' }),
)

export type IonBinary = v.InferOutput<typeof IonBinarySchema>

export const IonTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576)),
  v.metadata({ ref: 'IonText' }),
)

export type IonText = v.InferOutput<typeof IonTextSchema>

export const ValueHolderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IonBinary: v.intersect([
          IonBinarySchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Ion binary value contained in a <code>ValueHolder</code> structure.',
            ),
          ),
        ]),
        IonText: v.intersect([
          IonTextSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure that can contain a value in multiple encoding formats.'),
  ),
  v.metadata({ ref: 'ValueHolder' }),
)

export type ValueHolder = v.InferOutput<typeof ValueHolderSchema>

export const ValueHoldersSchema = v.pipe(
  v.array(ValueHolderSchema),
  v.metadata({ ref: 'ValueHolders' }),
)

export type ValueHolders = v.InferOutput<typeof ValueHoldersSchema>

export const PageTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z-0-9+\/=]+$/), v.minCodePoints(4), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PageToken' }),
)

export type PageToken = v.InferOutput<typeof PageTokenSchema>

export const PageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Values: v.intersect([
          ValueHoldersSchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains values in multiple encoding formats.'),
          ),
        ]),
        NextPageToken: v.intersect([
          PageTokenSchema,
          v.pipe(v.any(), v.description('The token of the next page.')),
        ]),
      }),
    ),
    v.description('Contains details of the fetched page.'),
  ),
  v.metadata({ ref: 'Page' }),
)

export type Page = v.InferOutput<typeof PageSchema>

export const ExecuteStatementResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FirstPage: v.intersect([
          PageSchema,
          v.pipe(v.any(), v.description('Contains the details of the first fetched page.')),
        ]),
        TimingInformation: v.intersect([
          TimingInformationSchema,
          v.pipe(
            v.any(),
            v.description('Contains server-side performance information for the command.'),
          ),
        ]),
        ConsumedIOs: v.intersect([
          IOUsageSchema,
          v.pipe(
            v.any(),
            v.description('Contains metrics about the number of I/O requests that were consumed.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the details of the executed statement.'),
  ),
  v.metadata({ ref: 'ExecuteStatementResult' }),
)

export type ExecuteStatementResult = v.InferOutput<typeof ExecuteStatementResultSchema>

export const FetchPageResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Page: v.intersect([
          PageSchema,
          v.pipe(v.any(), v.description('Contains details of the fetched page.')),
        ]),
        TimingInformation: v.intersect([
          TimingInformationSchema,
          v.pipe(
            v.any(),
            v.description('Contains server-side performance information for the command.'),
          ),
        ]),
        ConsumedIOs: v.intersect([
          IOUsageSchema,
          v.pipe(
            v.any(),
            v.description('Contains metrics about the number of I/O requests that were consumed.'),
          ),
        ]),
      }),
    ),
    v.description('Contains the page that was fetched.'),
  ),
  v.metadata({ ref: 'FetchPageResult' }),
)

export type FetchPageResult = v.InferOutput<typeof FetchPageResultSchema>

export const SendCommandResultSchema = v.pipe(
  v.partial(
    v.object({
      StartSession: v.intersect([
        StartSessionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the details of the started session that includes a session token. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
          ),
        ),
      ]),
      StartTransaction: v.intersect([
        StartTransactionResultSchema,
        v.pipe(v.any(), v.description('Contains the details of the started transaction.')),
      ]),
      EndSession: v.intersect([
        EndSessionResultSchema,
        v.pipe(v.any(), v.description('Contains the details of the ended session.')),
      ]),
      CommitTransaction: v.intersect([
        CommitTransactionResultSchema,
        v.pipe(v.any(), v.description('Contains the details of the committed transaction.')),
      ]),
      AbortTransaction: v.intersect([
        AbortTransactionResultSchema,
        v.pipe(v.any(), v.description('Contains the details of the aborted transaction.')),
      ]),
      ExecuteStatement: v.intersect([
        ExecuteStatementResultSchema,
        v.pipe(v.any(), v.description('Contains the details of the executed statement.')),
      ]),
      FetchPage: v.intersect([
        FetchPageResultSchema,
        v.pipe(v.any(), v.description('Contains the details of the fetched page.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendCommandResult' }),
)

export type SendCommandResult = v.InferOutput<typeof SendCommandResultSchema>

export const LedgerNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'LedgerName' }),
)

export type LedgerName = v.InferOutput<typeof LedgerNameSchema>

export const StartSessionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      LedgerName: v.intersect([
        LedgerNameSchema,
        v.pipe(v.any(), v.description('The name of the ledger to start a new session against.')),
      ]),
    }),
    v.description('Specifies a request to start a new session.'),
  ),
  v.metadata({ ref: 'StartSessionRequest' }),
)

export type StartSessionRequest = v.InferOutput<typeof StartSessionRequestSchema>

export const StartTransactionRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Specifies a request to start a transaction.')),
  v.metadata({ ref: 'StartTransactionRequest' }),
)

export type StartTransactionRequest = v.InferOutput<typeof StartTransactionRequestSchema>

export const EndSessionRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Specifies a request to end the session.')),
  v.metadata({ ref: 'EndSessionRequest' }),
)

export type EndSessionRequest = v.InferOutput<typeof EndSessionRequestSchema>

export const CommitTransactionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      TransactionId: v.intersect([
        TransactionIdSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the transaction ID of the transaction to commit.'),
        ),
      ]),
      CommitDigest: v.intersect([
        CommitDigestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the commit digest for the transaction to commit. For every active transaction, the commit digest must be passed. QLDB validates <code>CommitDigest</code> and rejects the commit with an error if the digest computed on the client does not match the digest computed by QLDB.</p> <p>The purpose of the <code>CommitDigest</code> parameter is to ensure that QLDB commits a transaction if and only if the server has processed the exact set of statements sent by the client, in the same order that client sent them, and with no duplicates.</p>',
          ),
        ),
      ]),
    }),
    v.description('Contains the details of the transaction to commit.'),
  ),
  v.metadata({ ref: 'CommitTransactionRequest' }),
)

export type CommitTransactionRequest = v.InferOutput<typeof CommitTransactionRequestSchema>

export const AbortTransactionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Contains the details of the transaction to abort.'),
  ),
  v.metadata({ ref: 'AbortTransactionRequest' }),
)

export type AbortTransactionRequest = v.InferOutput<typeof AbortTransactionRequestSchema>

export const StatementSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
  v.metadata({ ref: 'Statement' }),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const StatementParametersSchema = v.pipe(
  v.array(ValueHolderSchema),
  v.metadata({ ref: 'StatementParameters' }),
)

export type StatementParameters = v.InferOutput<typeof StatementParametersSchema>

export const ExecuteStatementRequestSchema = v.pipe(
  v.pipe(
    v.object({
      TransactionId: v.intersect([
        TransactionIdSchema,
        v.pipe(v.any(), v.description('Specifies the transaction ID of the request.')),
      ]),
      Statement: v.intersect([
        StatementSchema,
        v.pipe(v.any(), v.description('Specifies the statement of the request.')),
      ]),
      Parameters: v.optional(
        v.intersect([
          StatementParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the parameters for the parameterized statement in the request.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies a request to execute a statement.'),
  ),
  v.metadata({ ref: 'ExecuteStatementRequest' }),
)

export type ExecuteStatementRequest = v.InferOutput<typeof ExecuteStatementRequestSchema>

export const FetchPageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      TransactionId: v.intersect([
        TransactionIdSchema,
        v.pipe(v.any(), v.description('Specifies the transaction ID of the page to be fetched.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(v.any(), v.description('Specifies the next page token of the page to be fetched.')),
      ]),
    }),
    v.description('Specifies the details of the page to be fetched.'),
  ),
  v.metadata({ ref: 'FetchPageRequest' }),
)

export type FetchPageRequest = v.InferOutput<typeof FetchPageRequestSchema>

export const SendCommandRequestSchema = v.pipe(
  v.partial(
    v.object({
      SessionToken: v.intersect([
        SessionTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the session token for the current command. A session token is constant throughout the life of the session.</p> <p>To obtain a session token, run the <code>StartSession</code> command. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.</p>',
          ),
        ),
      ]),
      StartSession: v.intersect([
        StartSessionRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'Command to start a new session. A session token is obtained as part of the response.',
          ),
        ),
      ]),
      StartTransaction: v.intersect([
        StartTransactionRequestSchema,
        v.pipe(v.any(), v.description('Command to start a new transaction.')),
      ]),
      EndSession: v.intersect([
        EndSessionRequestSchema,
        v.pipe(v.any(), v.description('Command to end the current session.')),
      ]),
      CommitTransaction: v.intersect([
        CommitTransactionRequestSchema,
        v.pipe(v.any(), v.description('Command to commit the specified transaction.')),
      ]),
      AbortTransaction: v.intersect([
        AbortTransactionRequestSchema,
        v.pipe(v.any(), v.description('Command to abort the current transaction.')),
      ]),
      ExecuteStatement: v.intersect([
        ExecuteStatementRequestSchema,
        v.pipe(
          v.any(),
          v.description('Command to execute a statement in the specified transaction.'),
        ),
      ]),
      FetchPage: v.intersect([
        FetchPageRequestSchema,
        v.pipe(v.any(), v.description('Command to fetch a page.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendCommandRequest' }),
)

export type SendCommandRequest = v.InferOutput<typeof SendCommandRequestSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InvalidSessionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSessionException' }),
)

export type InvalidSessionException = v.InferOutput<typeof InvalidSessionExceptionSchema>

export const OccConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OccConflictException' }),
)

export type OccConflictException = v.InferOutput<typeof OccConflictExceptionSchema>

export const RateExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RateExceededException' }),
)

export type RateExceededException = v.InferOutput<typeof RateExceededExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CapacityExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CapacityExceededException' }),
)

export type CapacityExceededException = v.InferOutput<typeof CapacityExceededExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
