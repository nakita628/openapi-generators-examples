import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DataIngestionJobSummariesSchema,
  DataIngestionJobSummarySchema,
  DatasetArnSchema,
  DatasetNameSchema,
  IngestionInputConfigurationSchema,
  IngestionJobIdSchema,
  IngestionJobStatusSchema,
  IngestionS3InputConfigurationSchema,
  InternalServerExceptionSchema,
  KeyPatternSchema,
  ListDataIngestionJobsRequestSchema,
  ListDataIngestionJobsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  S3BucketSchema,
  S3PrefixSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceListdataingestionjobsModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceListdataingestionjobs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DataIngestionJobSummaries: DataIngestionJobSummariesSchema,
    DataIngestionJobSummary: DataIngestionJobSummarySchema,
    DatasetArn: DatasetArnSchema,
    DatasetName: DatasetNameSchema,
    IngestionInputConfiguration: IngestionInputConfigurationSchema,
    IngestionJobId: IngestionJobIdSchema,
    IngestionJobStatus: IngestionJobStatusSchema,
    IngestionS3InputConfiguration: IngestionS3InputConfigurationSchema,
    InternalServerException: InternalServerExceptionSchema,
    KeyPattern: KeyPatternSchema,
    ListDataIngestionJobsRequest: ListDataIngestionJobsRequestSchema,
    ListDataIngestionJobsResponse: ListDataIngestionJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    S3Bucket: S3BucketSchema,
    S3Prefix: S3PrefixSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwslookoutequipmentfrontendserviceListdataingestionjobsModel.ListDataIngestionJobsQuery,
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceListdataingestionjobsModel.ListDataIngestionJobsHeaders,
      body: 'ListDataIngestionJobsRequest',
      response: {
        200: 'ListDataIngestionJobsResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'AccessDeniedException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Provides a list of all data ingestion jobs, including dataset name and ARN, S3 location of the input data, status, and so on. ',
        operationId: 'ListDataIngestionJobs',
      },
    },
  )
