import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchInferenceJobSchema,
  BatchInferenceJobConfigSchema,
  BatchInferenceJobInputSchema,
  BatchInferenceJobOutputSchema,
  DateSchema,
  DescribeBatchInferenceJobRequestSchema,
  DescribeBatchInferenceJobResponseSchema,
  FailureReasonSchema,
  HyperParametersSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  NameSchema,
  NumBatchResultsSchema,
  ParameterValueSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3DataConfigSchema,
  S3LocationSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribebatchinferencejobModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribebatchinferencejob = new Elysia()
  .model({
    Arn: ArnSchema,
    BatchInferenceJob: BatchInferenceJobSchema,
    BatchInferenceJobConfig: BatchInferenceJobConfigSchema,
    BatchInferenceJobInput: BatchInferenceJobInputSchema,
    BatchInferenceJobOutput: BatchInferenceJobOutputSchema,
    Date: DateSchema,
    DescribeBatchInferenceJobRequest: DescribeBatchInferenceJobRequestSchema,
    DescribeBatchInferenceJobResponse: DescribeBatchInferenceJobResponseSchema,
    FailureReason: FailureReasonSchema,
    HyperParameters: HyperParametersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    Name: NameSchema,
    NumBatchResults: NumBatchResultsSchema,
    ParameterValue: ParameterValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3DataConfig: S3DataConfigSchema,
    S3Location: S3LocationSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonpersonalizeDescribebatchinferencejobModel.DescribeBatchInferenceJobHeaders,
    body: 'DescribeBatchInferenceJobRequest',
    response: {
      200: 'DescribeBatchInferenceJobResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Gets the properties of a batch inference job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate the recommendations.',
      operationId: 'DescribeBatchInferenceJob',
    },
  })
