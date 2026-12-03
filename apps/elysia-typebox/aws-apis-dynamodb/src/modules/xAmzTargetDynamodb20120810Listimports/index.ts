import { Elysia } from 'elysia'
import {
  CloudWatchLogGroupArnSchema,
  ImportArnSchema,
  ImportEndTimeSchema,
  ImportNextTokenSchema,
  ImportStartTimeSchema,
  ImportStatusSchema,
  ImportSummarySchema,
  ImportSummaryListSchema,
  InputFormatSchema,
  LimitExceededExceptionSchema,
  ListImportsInputSchema,
  ListImportsMaxLimitSchema,
  ListImportsOutputSchema,
  S3BucketSchema,
  S3BucketOwnerSchema,
  S3BucketSourceSchema,
  S3PrefixSchema,
  TableArnSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810ListimportsModel } from './model'

export const xAmzTargetDynamodb20120810Listimports = new Elysia()
  .model({
    CloudWatchLogGroupArn: CloudWatchLogGroupArnSchema,
    ImportArn: ImportArnSchema,
    ImportEndTime: ImportEndTimeSchema,
    ImportNextToken: ImportNextTokenSchema,
    ImportStartTime: ImportStartTimeSchema,
    ImportStatus: ImportStatusSchema,
    ImportSummary: ImportSummarySchema,
    ImportSummaryList: ImportSummaryListSchema,
    InputFormat: InputFormatSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListImportsInput: ListImportsInputSchema,
    ListImportsMaxLimit: ListImportsMaxLimitSchema,
    ListImportsOutput: ListImportsOutputSchema,
    S3Bucket: S3BucketSchema,
    S3BucketOwner: S3BucketOwnerSchema,
    S3BucketSource: S3BucketSourceSchema,
    S3Prefix: S3PrefixSchema,
    TableArn: TableArnSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.ListImports', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDynamodb20120810ListimportsModel.ListImportsQuery,
    headers: XAmzTargetDynamodb20120810ListimportsModel.ListImportsHeaders,
    body: 'ListImportsInput',
    response: { 200: 'ListImportsOutput', 480: 'LimitExceededException' },
    detail: {
      tags: [],
      description: ' Lists completed imports within the past 90 days. ',
      operationId: 'ListImports',
    },
  })
