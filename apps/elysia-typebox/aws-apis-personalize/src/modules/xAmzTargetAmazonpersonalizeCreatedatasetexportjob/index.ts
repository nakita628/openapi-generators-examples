import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateDatasetExportJobRequestSchema,
  CreateDatasetExportJobResponseSchema,
  DatasetExportJobOutputSchema,
  IngestionModeSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3DataConfigSchema,
  S3LocationSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TooManyTagsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeCreatedatasetexportjobModel } from './model'

export const xAmzTargetAmazonpersonalizeCreatedatasetexportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateDatasetExportJobRequest: CreateDatasetExportJobRequestSchema,
    CreateDatasetExportJobResponse: CreateDatasetExportJobResponseSchema,
    DatasetExportJobOutput: DatasetExportJobOutputSchema,
    IngestionMode: IngestionModeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3DataConfig: S3DataConfigSchema,
    S3Location: S3LocationSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeCreatedatasetexportjobModel.CreateDatasetExportJobHeaders,
    body: 'CreateDatasetExportJobRequest',
    response: {
      200: 'CreateDatasetExportJobResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceAlreadyExistsException',
      483: 'LimitExceededException',
      484: 'ResourceInUseException',
      485: 'TooManyTagsException',
    },
    detail: {
      tags: [],
      description:
        '<p> Creates a job that exports data from your dataset to an Amazon S3 bucket. To allow Amazon Personalize to export the training data, you must specify an service-linked IAM role that gives Amazon Personalize <code>PutObject</code> permissions for your Amazon S3 bucket. For information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/export-data.html">Exporting a dataset</a> in the Amazon Personalize developer guide. </p> <p> <b>Status</b> </p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul> <p> To get the status of the export job, call <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetExportJob.html">DescribeDatasetExportJob</a>, and specify the Amazon Resource Name (ARN) of the dataset export job. The dataset export is complete when the status shows as ACTIVE. If the status shows as CREATE FAILED, the response includes a <code>failureReason</code> key, which describes why the job failed. </p>',
      operationId: 'CreateDatasetExportJob',
    },
  })
