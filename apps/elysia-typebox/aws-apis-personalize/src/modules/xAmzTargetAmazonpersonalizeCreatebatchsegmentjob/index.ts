import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchSegmentJobInputSchema,
  BatchSegmentJobOutputSchema,
  CreateBatchSegmentJobRequestSchema,
  CreateBatchSegmentJobResponseSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  NumBatchResultsSchema,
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
import { XAmzTargetAmazonpersonalizeCreatebatchsegmentjobModel } from './model'

export const xAmzTargetAmazonpersonalizeCreatebatchsegmentjob = new Elysia()
  .model({
    Arn: ArnSchema,
    BatchSegmentJobInput: BatchSegmentJobInputSchema,
    BatchSegmentJobOutput: BatchSegmentJobOutputSchema,
    CreateBatchSegmentJobRequest: CreateBatchSegmentJobRequestSchema,
    CreateBatchSegmentJobResponse: CreateBatchSegmentJobResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    NumBatchResults: NumBatchResultsSchema,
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
  .post('/#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeCreatebatchsegmentjobModel.CreateBatchSegmentJobHeaders,
    body: 'CreateBatchSegmentJobRequest',
    response: {
      200: 'CreateBatchSegmentJobResponse',
      480: 'InvalidInputException',
      481: 'ResourceAlreadyExistsException',
      482: 'LimitExceededException',
      483: 'ResourceNotFoundException',
      484: 'ResourceInUseException',
      485: 'TooManyTagsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a batch segment job. The operation can handle up to 50 million records and the input file must be in JSON format. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recommendations-batch.html">Getting batch recommendations and user segments</a>.',
      operationId: 'CreateBatchSegmentJob',
    },
  })
