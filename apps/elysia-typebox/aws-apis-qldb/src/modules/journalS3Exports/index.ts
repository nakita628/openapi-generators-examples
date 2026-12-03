import { Elysia } from 'elysia'
import {
  ArnSchema,
  ExportStatusSchema,
  JournalS3ExportDescriptionSchema,
  JournalS3ExportListSchema,
  LedgerNameSchema,
  ListJournalS3ExportsResponseSchema,
  NextTokenSchema,
  OutputFormatSchema,
  S3BucketSchema,
  S3EncryptionConfigurationSchema,
  S3ExportConfigurationSchema,
  S3ObjectEncryptionTypeSchema,
  S3PrefixSchema,
  TimestampSchema,
  UniqueIdSchema,
} from '../../components/schemas'
import { JournalS3ExportsModel } from './model'

export const journalS3Exports = new Elysia()
  .model({
    Arn: ArnSchema,
    ExportStatus: ExportStatusSchema,
    JournalS3ExportDescription: JournalS3ExportDescriptionSchema,
    JournalS3ExportList: JournalS3ExportListSchema,
    LedgerName: LedgerNameSchema,
    ListJournalS3ExportsResponse: ListJournalS3ExportsResponseSchema,
    NextToken: NextTokenSchema,
    OutputFormat: OutputFormatSchema,
    S3Bucket: S3BucketSchema,
    S3EncryptionConfiguration: S3EncryptionConfigurationSchema,
    S3ExportConfiguration: S3ExportConfigurationSchema,
    S3ObjectEncryptionType: S3ObjectEncryptionTypeSchema,
    S3Prefix: S3PrefixSchema,
    Timestamp: TimestampSchema,
    UniqueId: UniqueIdSchema,
  })
  .get('/journal-s3-exports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: JournalS3ExportsModel.ListJournalS3ExportsQuery,
    headers: JournalS3ExportsModel.ListJournalS3ExportsHeaders,
    response: { 200: 'ListJournalS3ExportsResponse' },
    detail: {
      tags: [],
      description:
        '<p>Returns an array of journal export job descriptions for all ledgers that are associated with the current Amazon Web Services account and Region.</p> <p>This action returns a maximum of <code>MaxResults</code> items, and is paginated so that you can retrieve all the items by calling <code>ListJournalS3Exports</code> multiple times.</p> <p>This action does not return any expired export jobs. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/export-journal.request.html#export-journal.request.expiration">Export job expiration</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
      operationId: 'ListJournalS3Exports',
    },
  })
