import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const SessionTokenSchema = z
  .string()
  .regex(/^[A-Za-z-0-9+\/=]+$/)
  .min(4)
  .max(1024)
  .meta({ ref: 'SessionToken' })

export type SessionToken = z.infer<typeof SessionTokenSchema>

export const ProcessingTimeMillisecondsSchema = z.int().meta({ ref: 'ProcessingTimeMilliseconds' })

export type ProcessingTimeMilliseconds = z.infer<typeof ProcessingTimeMillisecondsSchema>

export const TimingInformationSchema = z
  .object({
    ProcessingTimeMilliseconds: z
      .intersection(
        ProcessingTimeMillisecondsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that QLDB spent on processing the command, measured in milliseconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains server-side performance information for a command. Amazon QLDB captures timing information between the times when it receives the request and when it sends the corresponding response.',
  })
  .meta({ ref: 'TimingInformation' })

export type TimingInformation = z.infer<typeof TimingInformationSchema>

export const StartSessionResultSchema = z
  .object({
    SessionToken: z
      .intersection(
        SessionTokenSchema,
        z
          .any()
          .meta({
            description:
              'Session token of the started session. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
          }),
      )
      .exactOptional(),
    TimingInformation: z
      .intersection(
        TimingInformationSchema,
        z
          .any()
          .meta({ description: 'Contains server-side performance information for the command.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the started session.' })
  .meta({ ref: 'StartSessionResult' })

export type StartSessionResult = z.infer<typeof StartSessionResultSchema>

export const TransactionIdSchema = z
  .string()
  .regex(/^[A-Za-z-0-9]+$/)
  .length(22)
  .meta({ ref: 'TransactionId' })

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const StartTransactionResultSchema = z
  .object({
    TransactionId: z
      .intersection(
        TransactionIdSchema,
        z.any().meta({ description: 'The transaction ID of the started transaction.' }),
      )
      .exactOptional(),
    TimingInformation: z
      .intersection(
        TimingInformationSchema,
        z
          .any()
          .meta({ description: 'Contains server-side performance information for the command.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the started transaction.' })
  .meta({ ref: 'StartTransactionResult' })

export type StartTransactionResult = z.infer<typeof StartTransactionResultSchema>

export const EndSessionResultSchema = z
  .object({
    TimingInformation: z
      .intersection(
        TimingInformationSchema,
        z
          .any()
          .meta({ description: 'Contains server-side performance information for the command.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the ended session.' })
  .meta({ ref: 'EndSessionResult' })

export type EndSessionResult = z.infer<typeof EndSessionResultSchema>

export const CommitDigestSchema = z.string().meta({ ref: 'CommitDigest' })

export type CommitDigest = z.infer<typeof CommitDigestSchema>

export const ReadIOsSchema = z.int().meta({ ref: 'ReadIOs' })

export type ReadIOs = z.infer<typeof ReadIOsSchema>

export const WriteIOsSchema = z.int().meta({ ref: 'WriteIOs' })

export type WriteIOs = z.infer<typeof WriteIOsSchema>

export const IOUsageSchema = z
  .object({
    ReadIOs: z
      .intersection(
        ReadIOsSchema,
        z.any().meta({ description: 'The number of read I/O requests that the command made.' }),
      )
      .exactOptional(),
    WriteIOs: z
      .intersection(
        WriteIOsSchema,
        z.any().meta({ description: 'The number of write I/O requests that the command made.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains I/O usage metrics for a command that was invoked.' })
  .meta({ ref: 'IOUsage' })

export type IOUsage = z.infer<typeof IOUsageSchema>

export const CommitTransactionResultSchema = z
  .object({
    TransactionId: z
      .intersection(
        TransactionIdSchema,
        z.any().meta({ description: 'The transaction ID of the committed transaction.' }),
      )
      .exactOptional(),
    CommitDigest: z
      .intersection(
        CommitDigestSchema,
        z.any().meta({ description: 'The commit digest of the committed transaction.' }),
      )
      .exactOptional(),
    TimingInformation: z
      .intersection(
        TimingInformationSchema,
        z
          .any()
          .meta({ description: 'Contains server-side performance information for the command.' }),
      )
      .exactOptional(),
    ConsumedIOs: z
      .intersection(
        IOUsageSchema,
        z
          .any()
          .meta({
            description: 'Contains metrics about the number of I/O requests that were consumed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the committed transaction.' })
  .meta({ ref: 'CommitTransactionResult' })

export type CommitTransactionResult = z.infer<typeof CommitTransactionResultSchema>

export const AbortTransactionResultSchema = z
  .object({
    TimingInformation: z
      .intersection(
        TimingInformationSchema,
        z
          .any()
          .meta({ description: 'Contains server-side performance information for the command.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the aborted transaction.' })
  .meta({ ref: 'AbortTransactionResult' })

export type AbortTransactionResult = z.infer<typeof AbortTransactionResultSchema>

export const IonBinarySchema = z.string().min(1).max(131072).meta({ ref: 'IonBinary' })

export type IonBinary = z.infer<typeof IonBinarySchema>

export const IonTextSchema = z.string().min(1).max(1048576).meta({ ref: 'IonText' })

export type IonText = z.infer<typeof IonTextSchema>

export const ValueHolderSchema = z
  .object({
    IonBinary: z
      .intersection(
        IonBinarySchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Ion binary value contained in a <code>ValueHolder</code> structure.',
          }),
      )
      .exactOptional(),
    IonText: z
      .intersection(
        IonTextSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that can contain a value in multiple encoding formats.' })
  .meta({ ref: 'ValueHolder' })

export type ValueHolder = z.infer<typeof ValueHolderSchema>

export const ValueHoldersSchema = z.array(ValueHolderSchema).meta({ ref: 'ValueHolders' })

export type ValueHolders = z.infer<typeof ValueHoldersSchema>

export const PageTokenSchema = z
  .string()
  .regex(/^[A-Za-z-0-9+\/=]+$/)
  .min(4)
  .max(1024)
  .meta({ ref: 'PageToken' })

export type PageToken = z.infer<typeof PageTokenSchema>

export const PageSchema = z
  .object({
    Values: z
      .intersection(
        ValueHoldersSchema,
        z
          .any()
          .meta({ description: 'A structure that contains values in multiple encoding formats.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(PageTokenSchema, z.any().meta({ description: 'The token of the next page.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains details of the fetched page.' })
  .meta({ ref: 'Page' })

export type Page = z.infer<typeof PageSchema>

export const ExecuteStatementResultSchema = z
  .object({
    FirstPage: z
      .intersection(
        PageSchema,
        z.any().meta({ description: 'Contains the details of the first fetched page.' }),
      )
      .exactOptional(),
    TimingInformation: z
      .intersection(
        TimingInformationSchema,
        z
          .any()
          .meta({ description: 'Contains server-side performance information for the command.' }),
      )
      .exactOptional(),
    ConsumedIOs: z
      .intersection(
        IOUsageSchema,
        z
          .any()
          .meta({
            description: 'Contains metrics about the number of I/O requests that were consumed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of the executed statement.' })
  .meta({ ref: 'ExecuteStatementResult' })

export type ExecuteStatementResult = z.infer<typeof ExecuteStatementResultSchema>

export const FetchPageResultSchema = z
  .object({
    Page: z
      .intersection(
        PageSchema,
        z.any().meta({ description: 'Contains details of the fetched page.' }),
      )
      .exactOptional(),
    TimingInformation: z
      .intersection(
        TimingInformationSchema,
        z
          .any()
          .meta({ description: 'Contains server-side performance information for the command.' }),
      )
      .exactOptional(),
    ConsumedIOs: z
      .intersection(
        IOUsageSchema,
        z
          .any()
          .meta({
            description: 'Contains metrics about the number of I/O requests that were consumed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the page that was fetched.' })
  .meta({ ref: 'FetchPageResult' })

export type FetchPageResult = z.infer<typeof FetchPageResultSchema>

export const SendCommandResultSchema = z
  .object({
    StartSession: z
      .intersection(
        StartSessionResultSchema,
        z
          .any()
          .meta({
            description:
              'Contains the details of the started session that includes a session token. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.',
          }),
      )
      .exactOptional(),
    StartTransaction: z
      .intersection(
        StartTransactionResultSchema,
        z.any().meta({ description: 'Contains the details of the started transaction.' }),
      )
      .exactOptional(),
    EndSession: z
      .intersection(
        EndSessionResultSchema,
        z.any().meta({ description: 'Contains the details of the ended session.' }),
      )
      .exactOptional(),
    CommitTransaction: z
      .intersection(
        CommitTransactionResultSchema,
        z.any().meta({ description: 'Contains the details of the committed transaction.' }),
      )
      .exactOptional(),
    AbortTransaction: z
      .intersection(
        AbortTransactionResultSchema,
        z.any().meta({ description: 'Contains the details of the aborted transaction.' }),
      )
      .exactOptional(),
    ExecuteStatement: z
      .intersection(
        ExecuteStatementResultSchema,
        z.any().meta({ description: 'Contains the details of the executed statement.' }),
      )
      .exactOptional(),
    FetchPage: z
      .intersection(
        FetchPageResultSchema,
        z.any().meta({ description: 'Contains the details of the fetched page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendCommandResult' })

export type SendCommandResult = z.infer<typeof SendCommandResultSchema>

export const LedgerNameSchema = z
  .string()
  .regex(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
  .min(1)
  .max(32)
  .meta({ ref: 'LedgerName' })

export type LedgerName = z.infer<typeof LedgerNameSchema>

export const StartSessionRequestSchema = z
  .object({
    LedgerName: z.intersection(
      LedgerNameSchema,
      z.any().meta({ description: 'The name of the ledger to start a new session against.' }),
    ),
  })
  .meta({ description: 'Specifies a request to start a new session.' })
  .meta({ ref: 'StartSessionRequest' })

export type StartSessionRequest = z.infer<typeof StartSessionRequestSchema>

export const StartTransactionRequestSchema = z
  .object({})
  .meta({ description: 'Specifies a request to start a transaction.' })
  .meta({ ref: 'StartTransactionRequest' })

export type StartTransactionRequest = z.infer<typeof StartTransactionRequestSchema>

export const EndSessionRequestSchema = z
  .object({})
  .meta({ description: 'Specifies a request to end the session.' })
  .meta({ ref: 'EndSessionRequest' })

export type EndSessionRequest = z.infer<typeof EndSessionRequestSchema>

export const CommitTransactionRequestSchema = z
  .object({
    TransactionId: z.intersection(
      TransactionIdSchema,
      z.any().meta({ description: 'Specifies the transaction ID of the transaction to commit.' }),
    ),
    CommitDigest: z.intersection(
      CommitDigestSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the commit digest for the transaction to commit. For every active transaction, the commit digest must be passed. QLDB validates <code>CommitDigest</code> and rejects the commit with an error if the digest computed on the client does not match the digest computed by QLDB.</p> <p>The purpose of the <code>CommitDigest</code> parameter is to ensure that QLDB commits a transaction if and only if the server has processed the exact set of statements sent by the client, in the same order that client sent them, and with no duplicates.</p>',
        }),
    ),
  })
  .meta({ description: 'Contains the details of the transaction to commit.' })
  .meta({ ref: 'CommitTransactionRequest' })

export type CommitTransactionRequest = z.infer<typeof CommitTransactionRequestSchema>

export const AbortTransactionRequestSchema = z
  .object({})
  .meta({ description: 'Contains the details of the transaction to abort.' })
  .meta({ ref: 'AbortTransactionRequest' })

export type AbortTransactionRequest = z.infer<typeof AbortTransactionRequestSchema>

export const StatementSchema = z.string().min(1).max(100000).meta({ ref: 'Statement' })

export type Statement = z.infer<typeof StatementSchema>

export const StatementParametersSchema = z
  .array(ValueHolderSchema)
  .meta({ ref: 'StatementParameters' })

export type StatementParameters = z.infer<typeof StatementParametersSchema>

export const ExecuteStatementRequestSchema = z
  .object({
    TransactionId: z.intersection(
      TransactionIdSchema,
      z.any().meta({ description: 'Specifies the transaction ID of the request.' }),
    ),
    Statement: z.intersection(
      StatementSchema,
      z.any().meta({ description: 'Specifies the statement of the request.' }),
    ),
    Parameters: z
      .intersection(
        StatementParametersSchema,
        z
          .any()
          .meta({
            description: 'Specifies the parameters for the parameterized statement in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a request to execute a statement.' })
  .meta({ ref: 'ExecuteStatementRequest' })

export type ExecuteStatementRequest = z.infer<typeof ExecuteStatementRequestSchema>

export const FetchPageRequestSchema = z
  .object({
    TransactionId: z.intersection(
      TransactionIdSchema,
      z.any().meta({ description: 'Specifies the transaction ID of the page to be fetched.' }),
    ),
    NextPageToken: z.intersection(
      PageTokenSchema,
      z.any().meta({ description: 'Specifies the next page token of the page to be fetched.' }),
    ),
  })
  .meta({ description: 'Specifies the details of the page to be fetched.' })
  .meta({ ref: 'FetchPageRequest' })

export type FetchPageRequest = z.infer<typeof FetchPageRequestSchema>

export const SendCommandRequestSchema = z
  .object({
    SessionToken: z
      .intersection(
        SessionTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the session token for the current command. A session token is constant throughout the life of the session.</p> <p>To obtain a session token, run the <code>StartSession</code> command. This <code>SessionToken</code> is required for every subsequent command that is issued during the current session.</p>',
          }),
      )
      .exactOptional(),
    StartSession: z
      .intersection(
        StartSessionRequestSchema,
        z
          .any()
          .meta({
            description:
              'Command to start a new session. A session token is obtained as part of the response.',
          }),
      )
      .exactOptional(),
    StartTransaction: z
      .intersection(
        StartTransactionRequestSchema,
        z.any().meta({ description: 'Command to start a new transaction.' }),
      )
      .exactOptional(),
    EndSession: z
      .intersection(
        EndSessionRequestSchema,
        z.any().meta({ description: 'Command to end the current session.' }),
      )
      .exactOptional(),
    CommitTransaction: z
      .intersection(
        CommitTransactionRequestSchema,
        z.any().meta({ description: 'Command to commit the specified transaction.' }),
      )
      .exactOptional(),
    AbortTransaction: z
      .intersection(
        AbortTransactionRequestSchema,
        z.any().meta({ description: 'Command to abort the current transaction.' }),
      )
      .exactOptional(),
    ExecuteStatement: z
      .intersection(
        ExecuteStatementRequestSchema,
        z
          .any()
          .meta({ description: 'Command to execute a statement in the specified transaction.' }),
      )
      .exactOptional(),
    FetchPage: z
      .intersection(
        FetchPageRequestSchema,
        z.any().meta({ description: 'Command to fetch a page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendCommandRequest' })

export type SendCommandRequest = z.infer<typeof SendCommandRequestSchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InvalidSessionExceptionSchema = z.any().meta({ ref: 'InvalidSessionException' })

export type InvalidSessionException = z.infer<typeof InvalidSessionExceptionSchema>

export const OccConflictExceptionSchema = z.any().meta({ ref: 'OccConflictException' })

export type OccConflictException = z.infer<typeof OccConflictExceptionSchema>

export const RateExceededExceptionSchema = z.any().meta({ ref: 'RateExceededException' })

export type RateExceededException = z.infer<typeof RateExceededExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const CapacityExceededExceptionSchema = z.any().meta({ ref: 'CapacityExceededException' })

export type CapacityExceededException = z.infer<typeof CapacityExceededExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
