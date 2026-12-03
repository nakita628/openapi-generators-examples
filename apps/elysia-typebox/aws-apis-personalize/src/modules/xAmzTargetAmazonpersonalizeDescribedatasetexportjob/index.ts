import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetExportJobSchema,
  DatasetExportJobOutputSchema,
  DateSchema,
  DescribeDatasetExportJobRequestSchema,
  DescribeDatasetExportJobResponseSchema,
  FailureReasonSchema,
  IngestionModeSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  S3DataConfigSchema,
  S3LocationSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribedatasetexportjobModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribedatasetexportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetExportJob: DatasetExportJobSchema,
    DatasetExportJobOutput: DatasetExportJobOutputSchema,
    Date: DateSchema,
    DescribeDatasetExportJobRequest: DescribeDatasetExportJobRequestSchema,
    DescribeDatasetExportJobResponse: DescribeDatasetExportJobResponseSchema,
    FailureReason: FailureReasonSchema,
    IngestionMode: IngestionModeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3DataConfig: S3DataConfigSchema,
    S3Location: S3LocationSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonpersonalizeDescribedatasetexportjobModel.DescribeDatasetExportJobHeaders,
    body: 'DescribeDatasetExportJobRequest',
    response: {
      200: 'DescribeDatasetExportJobResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes the dataset export job created by <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>, including the export job status.',
      operationId: 'DescribeDatasetExportJob',
    },
  })
