import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchSegmentJobSchema,
  BatchSegmentJobInputSchema,
  BatchSegmentJobOutputSchema,
  DateSchema,
  DescribeBatchSegmentJobRequestSchema,
  DescribeBatchSegmentJobResponseSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  NameSchema,
  NumBatchResultsSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3DataConfigSchema,
  S3LocationSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribebatchsegmentjobModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribebatchsegmentjob = new Elysia()
  .model({
    Arn: ArnSchema,
    BatchSegmentJob: BatchSegmentJobSchema,
    BatchSegmentJobInput: BatchSegmentJobInputSchema,
    BatchSegmentJobOutput: BatchSegmentJobOutputSchema,
    Date: DateSchema,
    DescribeBatchSegmentJobRequest: DescribeBatchSegmentJobRequestSchema,
    DescribeBatchSegmentJobResponse: DescribeBatchSegmentJobResponseSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    Name: NameSchema,
    NumBatchResults: NumBatchResultsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3DataConfig: S3DataConfigSchema,
    S3Location: S3LocationSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescribebatchsegmentjobModel.DescribeBatchSegmentJobHeaders,
    body: 'DescribeBatchSegmentJobRequest',
    response: {
      200: 'DescribeBatchSegmentJobResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Gets the properties of a batch segment job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate segments.',
      operationId: 'DescribeBatchSegmentJob',
    },
  })
