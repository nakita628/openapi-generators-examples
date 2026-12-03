import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BaseModelNameSchema,
  BooleanSchema,
  CLMLanguageCodeSchema,
  DataAccessRoleArnSchema,
  DateTimeSchema,
  DescribeLanguageModelRequestSchema,
  DescribeLanguageModelResponseSchema,
  FailureReasonSchema,
  InputDataConfigSchema,
  InternalFailureExceptionSchema,
  LanguageModelSchema,
  LimitExceededExceptionSchema,
  ModelNameSchema,
  ModelStatusSchema,
  NotFoundExceptionSchema,
  UriSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDescribelanguagemodelModel } from './model'

export const xAmzTargetTranscribeDescribelanguagemodel = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BaseModelName: BaseModelNameSchema,
    Boolean: BooleanSchema,
    CLMLanguageCode: CLMLanguageCodeSchema,
    DataAccessRoleArn: DataAccessRoleArnSchema,
    DateTime: DateTimeSchema,
    DescribeLanguageModelRequest: DescribeLanguageModelRequestSchema,
    DescribeLanguageModelResponse: DescribeLanguageModelResponseSchema,
    FailureReason: FailureReasonSchema,
    InputDataConfig: InputDataConfigSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageModel: LanguageModelSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ModelName: ModelNameSchema,
    ModelStatus: ModelStatusSchema,
    NotFoundException: NotFoundExceptionSchema,
    Uri: UriSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DescribeLanguageModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeDescribelanguagemodelModel.DescribeLanguageModelHeaders,
    body: 'DescribeLanguageModelRequest',
    response: {
      200: 'DescribeLanguageModelResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<p>Provides information about the specified custom language model.</p> <p>This operation also shows if the base language model that you used to create your custom language model has been updated. If Amazon Transcribe has updated the base model, you can create a new custom language model using the updated base model.</p> <p>If you tried to create a new custom language model and the request wasn't successful, you can use <code>DescribeLanguageModel</code> to help identify the reason for this failure.</p>",
      operationId: 'DescribeLanguageModel',
    },
  })
