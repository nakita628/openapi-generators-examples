import { Elysia } from 'elysia'
import {
  ArnSchema,
  BooleanSchema,
  DataSourceSchema,
  DatasetImportJobSchema,
  DateSchema,
  DescribeDatasetImportJobRequestSchema,
  DescribeDatasetImportJobResponseSchema,
  FailureReasonSchema,
  ImportModeSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  S3LocationSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribedatasetimportjobModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribedatasetimportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    DataSource: DataSourceSchema,
    DatasetImportJob: DatasetImportJobSchema,
    Date: DateSchema,
    DescribeDatasetImportJobRequest: DescribeDatasetImportJobRequestSchema,
    DescribeDatasetImportJobResponse: DescribeDatasetImportJobResponseSchema,
    FailureReason: FailureReasonSchema,
    ImportMode: ImportModeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Location: S3LocationSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonpersonalizeDescribedatasetimportjobModel.DescribeDatasetImportJobHeaders,
    body: 'DescribeDatasetImportJobRequest',
    response: {
      200: 'DescribeDatasetImportJobResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes the dataset import job created by <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>, including the import job status.',
      operationId: 'DescribeDatasetImportJob',
    },
  })
