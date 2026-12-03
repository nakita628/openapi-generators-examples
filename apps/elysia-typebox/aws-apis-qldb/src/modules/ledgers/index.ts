import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  BooleanSchema,
  CancelJournalKinesisStreamResponseSchema,
  CreateLedgerResponseSchema,
  DeletionProtectionSchema,
  DescribeJournalKinesisStreamResponseSchema,
  DescribeJournalS3ExportResponseSchema,
  DescribeLedgerResponseSchema,
  DigestSchema,
  EncryptionStatusSchema,
  ErrorCauseSchema,
  ExportJournalToS3ResponseSchema,
  ExportStatusSchema,
  GetBlockResponseSchema,
  GetDigestResponseSchema,
  GetRevisionResponseSchema,
  InvalidParameterExceptionSchema,
  IonTextSchema,
  JournalKinesisStreamDescriptionSchema,
  JournalKinesisStreamDescriptionListSchema,
  JournalS3ExportDescriptionSchema,
  JournalS3ExportListSchema,
  KinesisConfigurationSchema,
  LedgerEncryptionDescriptionSchema,
  LedgerListSchema,
  LedgerNameSchema,
  LedgerStateSchema,
  LedgerSummarySchema,
  LimitExceededExceptionSchema,
  ListJournalKinesisStreamsForLedgerResponseSchema,
  ListJournalS3ExportsForLedgerResponseSchema,
  ListLedgersResponseSchema,
  NextTokenSchema,
  OutputFormatSchema,
  PermissionsModeSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePreconditionNotMetExceptionSchema,
  S3BucketSchema,
  S3EncryptionConfigurationSchema,
  S3ExportConfigurationSchema,
  S3ObjectEncryptionTypeSchema,
  S3PrefixSchema,
  StreamJournalToKinesisResponseSchema,
  StreamNameSchema,
  StreamStatusSchema,
  TagValueSchema,
  TimestampSchema,
  UniqueIdSchema,
  UpdateLedgerPermissionsModeResponseSchema,
  UpdateLedgerResponseSchema,
  ValueHolderSchema,
} from '../../components/schemas'
import { LedgersModel } from './model'

export const ledgers = new Elysia()
  .model({
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    CancelJournalKinesisStreamResponse: CancelJournalKinesisStreamResponseSchema,
    CreateLedgerResponse: CreateLedgerResponseSchema,
    DeletionProtection: DeletionProtectionSchema,
    DescribeJournalKinesisStreamResponse: DescribeJournalKinesisStreamResponseSchema,
    DescribeJournalS3ExportResponse: DescribeJournalS3ExportResponseSchema,
    DescribeLedgerResponse: DescribeLedgerResponseSchema,
    Digest: DigestSchema,
    EncryptionStatus: EncryptionStatusSchema,
    ErrorCause: ErrorCauseSchema,
    ExportJournalToS3Response: ExportJournalToS3ResponseSchema,
    ExportStatus: ExportStatusSchema,
    GetBlockResponse: GetBlockResponseSchema,
    GetDigestResponse: GetDigestResponseSchema,
    GetRevisionResponse: GetRevisionResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IonText: IonTextSchema,
    JournalKinesisStreamDescription: JournalKinesisStreamDescriptionSchema,
    JournalKinesisStreamDescriptionList: JournalKinesisStreamDescriptionListSchema,
    JournalS3ExportDescription: JournalS3ExportDescriptionSchema,
    JournalS3ExportList: JournalS3ExportListSchema,
    KinesisConfiguration: KinesisConfigurationSchema,
    LedgerEncryptionDescription: LedgerEncryptionDescriptionSchema,
    LedgerList: LedgerListSchema,
    LedgerName: LedgerNameSchema,
    LedgerState: LedgerStateSchema,
    LedgerSummary: LedgerSummarySchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListJournalKinesisStreamsForLedgerResponse: ListJournalKinesisStreamsForLedgerResponseSchema,
    ListJournalS3ExportsForLedgerResponse: ListJournalS3ExportsForLedgerResponseSchema,
    ListLedgersResponse: ListLedgersResponseSchema,
    NextToken: NextTokenSchema,
    OutputFormat: OutputFormatSchema,
    PermissionsMode: PermissionsModeSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourcePreconditionNotMetException: ResourcePreconditionNotMetExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3EncryptionConfiguration: S3EncryptionConfigurationSchema,
    S3ExportConfiguration: S3ExportConfigurationSchema,
    S3ObjectEncryptionType: S3ObjectEncryptionTypeSchema,
    S3Prefix: S3PrefixSchema,
    StreamJournalToKinesisResponse: StreamJournalToKinesisResponseSchema,
    StreamName: StreamNameSchema,
    StreamStatus: StreamStatusSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    UniqueId: UniqueIdSchema,
    UpdateLedgerPermissionsModeResponse: UpdateLedgerPermissionsModeResponseSchema,
    UpdateLedgerResponse: UpdateLedgerResponseSchema,
    ValueHolder: ValueHolderSchema,
  })
  .get('/ledgers/:name/journal-kinesis-streams/:streamId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.DescribeJournalKinesisStreamParams,
    headers: LedgersModel.DescribeJournalKinesisStreamHeaders,
    response: {
      200: 'DescribeJournalKinesisStreamResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns detailed information about a given Amazon QLDB journal stream. The output includes the Amazon Resource Name (ARN), stream name, current status, creation time, and the parameters of the original stream creation request.</p> <p>This action does not return any expired journal streams. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/streams.create.html#streams.create.states.expiration">Expiration for terminal streams</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
      operationId: 'DescribeJournalKinesisStream',
    },
  })
  .delete('/ledgers/:name/journal-kinesis-streams/:streamId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.CancelJournalKinesisStreamParams,
    headers: LedgersModel.CancelJournalKinesisStreamHeaders,
    response: {
      200: 'CancelJournalKinesisStreamResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        "<p>Ends a given Amazon QLDB journal stream. Before a stream can be canceled, its current status must be <code>ACTIVE</code>.</p> <p>You can't restart a stream after you cancel it. Canceled QLDB stream resources are subject to a 7-day retention period, so they are automatically deleted after this limit expires.</p>",
      operationId: 'CancelJournalKinesisStream',
    },
  })
  .get('/ledgers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LedgersModel.ListLedgersQuery,
    headers: LedgersModel.ListLedgersHeaders,
    response: { 200: 'ListLedgersResponse' },
    detail: {
      tags: [],
      description:
        '<p>Returns an array of ledger summaries that are associated with the current Amazon Web Services account and Region.</p> <p>This action returns a maximum of 100 items and is paginated so that you can retrieve all the items by calling <code>ListLedgers</code> multiple times.</p>',
      operationId: 'ListLedgers',
    },
  })
  .post('/ledgers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LedgersModel.CreateLedgerHeaders,
    body: LedgersModel.CreateLedgerBody,
    response: {
      200: 'CreateLedgerResponse',
      480: 'InvalidParameterException',
      481: 'ResourceAlreadyExistsException',
      482: 'LimitExceededException',
      483: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new ledger in your Amazon Web Services account in the current Region.',
      operationId: 'CreateLedger',
    },
  })
  .get('/ledgers/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.DescribeLedgerParams,
    headers: LedgersModel.DescribeLedgerHeaders,
    response: {
      200: 'DescribeLedgerResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about a ledger, including its state, permissions mode, encryption at rest settings, and when it was created.',
      operationId: 'DescribeLedger',
    },
  })
  .delete('/ledgers/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.DeleteLedgerParams,
    headers: LedgersModel.DeleteLedgerHeaders,
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
      483: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a ledger and all of its contents. This action is irreversible.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
      operationId: 'DeleteLedger',
    },
  })
  .patch('/ledgers/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.UpdateLedgerParams,
    headers: LedgersModel.UpdateLedgerHeaders,
    body: LedgersModel.UpdateLedgerBody,
    response: {
      200: 'UpdateLedgerResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Updates properties on a ledger.',
      operationId: 'UpdateLedger',
    },
  })
  .get('/ledgers/:name/journal-s3-exports/:exportId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.DescribeJournalS3ExportParams,
    headers: LedgersModel.DescribeJournalS3ExportHeaders,
    response: { 200: 'DescribeJournalS3ExportResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a journal export job, including the ledger name, export ID, creation time, current status, and the parameters of the original export creation request.</p> <p>This action does not return any expired export jobs. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/export-journal.request.html#export-journal.request.expiration">Export job expiration</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>If the export job with the given <code>ExportId</code> doesn\'t exist, then throws <code>ResourceNotFoundException</code>.</p> <p>If the ledger with the given <code>Name</code> doesn\'t exist, then throws <code>ResourceNotFoundException</code>.</p>',
      operationId: 'DescribeJournalS3Export',
    },
  })
  .get('/ledgers/:name/journal-s3-exports', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.ListJournalS3ExportsForLedgerParams,
    query: LedgersModel.ListJournalS3ExportsForLedgerQuery,
    headers: LedgersModel.ListJournalS3ExportsForLedgerHeaders,
    response: { 200: 'ListJournalS3ExportsForLedgerResponse' },
    detail: {
      tags: [],
      description:
        '<p>Returns an array of journal export job descriptions for a specified ledger.</p> <p>This action returns a maximum of <code>MaxResults</code> items, and is paginated so that you can retrieve all the items by calling <code>ListJournalS3ExportsForLedger</code> multiple times.</p> <p>This action does not return any expired export jobs. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/export-journal.request.html#export-journal.request.expiration">Export job expiration</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
      operationId: 'ListJournalS3ExportsForLedger',
    },
  })
  .post('/ledgers/:name/journal-s3-exports', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.ExportJournalToS3Params,
    headers: LedgersModel.ExportJournalToS3Headers,
    body: LedgersModel.ExportJournalToS3Body,
    response: {
      200: 'ExportJournalToS3Response',
      480: 'ResourceNotFoundException',
      481: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        '<p>Exports journal contents within a date and time range from a ledger into a specified Amazon Simple Storage Service (Amazon S3) bucket. A journal export job can write the data objects in either the text or binary representation of Amazon Ion format, or in <i>JSON Lines</i> text format.</p> <p>In JSON Lines format, each journal block in the exported data object is a valid JSON object that is delimited by a newline. You can use this format to easily integrate JSON exports with analytics tools such as Glue and Amazon Athena because these services can parse newline-delimited JSON automatically. For more information about the format, see <a href="https://jsonlines.org/">JSON Lines</a>.</p> <p>If the ledger with the given <code>Name</code> doesn\'t exist, then throws <code>ResourceNotFoundException</code>.</p> <p>If the ledger with the given <code>Name</code> is in <code>CREATING</code> status, then throws <code>ResourcePreconditionNotMetException</code>.</p> <p>You can initiate up to two concurrent journal export requests for each ledger. Beyond this limit, journal export requests throw <code>LimitExceededException</code>.</p>',
      operationId: 'ExportJournalToS3',
    },
  })
  .post('/ledgers/:name/block', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.GetBlockParams,
    headers: LedgersModel.GetBlockHeaders,
    body: LedgersModel.GetBlockBody,
    response: {
      200: 'GetBlockResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a block object at a specified address in a journal. Also returns a proof of the specified block for verification if <code>DigestTipAddress</code> is provided.</p> <p>For information about the data contents in a block, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/journal-contents.html">Journal contents</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>If the specified ledger doesn\'t exist or is in <code>DELETING</code> status, then throws <code>ResourceNotFoundException</code>.</p> <p>If the specified ledger is in <code>CREATING</code> status, then throws <code>ResourcePreconditionNotMetException</code>.</p> <p>If no block exists with the specified address, then throws <code>InvalidParameterException</code>.</p>',
      operationId: 'GetBlock',
    },
  })
  .post('/ledgers/:name/digest', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.GetDigestParams,
    headers: LedgersModel.GetDigestHeaders,
    response: {
      200: 'GetDigestResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        'Returns the digest of a ledger at the latest committed block in the journal. The response includes a 256-bit hash value and a block address.',
      operationId: 'GetDigest',
    },
  })
  .post('/ledgers/:name/revision', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.GetRevisionParams,
    headers: LedgersModel.GetRevisionHeaders,
    body: LedgersModel.GetRevisionBody,
    response: {
      200: 'GetRevisionResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        'Returns a revision data object for a specified document ID and block address. Also returns a proof of the specified revision for verification if <code>DigestTipAddress</code> is provided.',
      operationId: 'GetRevision',
    },
  })
  .get('/ledgers/:name/journal-kinesis-streams', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.ListJournalKinesisStreamsForLedgerParams,
    query: LedgersModel.ListJournalKinesisStreamsForLedgerQuery,
    headers: LedgersModel.ListJournalKinesisStreamsForLedgerHeaders,
    response: {
      200: 'ListJournalKinesisStreamsForLedgerResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns an array of all Amazon QLDB journal stream descriptors for a given ledger. The output of each stream descriptor includes the same details that are returned by <code>DescribeJournalKinesisStream</code>.</p> <p>This action does not return any expired journal streams. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/streams.create.html#streams.create.states.expiration">Expiration for terminal streams</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>This action returns a maximum of <code>MaxResults</code> items. It is paginated so that you can retrieve all the items by calling <code>ListJournalKinesisStreamsForLedger</code> multiple times.</p>',
      operationId: 'ListJournalKinesisStreamsForLedger',
    },
  })
  .post('/ledgers/:name/journal-kinesis-streams', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.StreamJournalToKinesisParams,
    headers: LedgersModel.StreamJournalToKinesisHeaders,
    body: LedgersModel.StreamJournalToKinesisBody,
    response: {
      200: 'StreamJournalToKinesisResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ResourcePreconditionNotMetException',
    },
    detail: {
      tags: [],
      description:
        "Creates a journal stream for a given Amazon QLDB ledger. The stream captures every document revision that is committed to the ledger's journal and delivers the data to a specified Amazon Kinesis Data Streams resource.",
      operationId: 'StreamJournalToKinesis',
    },
  })
  .patch('/ledgers/:name/permissions-mode', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LedgersModel.UpdateLedgerPermissionsModeParams,
    headers: LedgersModel.UpdateLedgerPermissionsModeHeaders,
    body: LedgersModel.UpdateLedgerPermissionsModeBody,
    response: {
      200: 'UpdateLedgerPermissionsModeResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the permissions mode of a ledger.</p> <important> <p>Before you switch to the <code>STANDARD</code> permissions mode, you must first create all required IAM policies and table tags to avoid disruption to your users. To learn more, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/ledger-management.basics.html#ledger-mgmt.basics.update-permissions.migrating">Migrating to the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </important>',
      operationId: 'UpdateLedgerPermissionsMode',
    },
  })
