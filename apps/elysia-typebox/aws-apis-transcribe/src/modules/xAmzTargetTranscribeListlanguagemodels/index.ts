import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BaseModelNameSchema,
  BooleanSchema,
  CLMLanguageCodeSchema,
  DataAccessRoleArnSchema,
  DateTimeSchema,
  FailureReasonSchema,
  InputDataConfigSchema,
  InternalFailureExceptionSchema,
  LanguageModelSchema,
  LimitExceededExceptionSchema,
  ListLanguageModelsRequestSchema,
  ListLanguageModelsResponseSchema,
  MaxResultsSchema,
  ModelNameSchema,
  ModelStatusSchema,
  ModelsSchema,
  NextTokenSchema,
  UriSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeListlanguagemodelsModel } from './model'

export const xAmzTargetTranscribeListlanguagemodels = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BaseModelName: BaseModelNameSchema,
    Boolean: BooleanSchema,
    CLMLanguageCode: CLMLanguageCodeSchema,
    DataAccessRoleArn: DataAccessRoleArnSchema,
    DateTime: DateTimeSchema,
    FailureReason: FailureReasonSchema,
    InputDataConfig: InputDataConfigSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageModel: LanguageModelSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListLanguageModelsRequest: ListLanguageModelsRequestSchema,
    ListLanguageModelsResponse: ListLanguageModelsResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelName: ModelNameSchema,
    ModelStatus: ModelStatusSchema,
    Models: ModelsSchema,
    NextToken: NextTokenSchema,
    Uri: UriSchema,
  })
  .post('/#X-Amz-Target=Transcribe.ListLanguageModels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTranscribeListlanguagemodelsModel.ListLanguageModelsQuery,
    headers: XAmzTargetTranscribeListlanguagemodelsModel.ListLanguageModelsHeaders,
    body: 'ListLanguageModelsRequest',
    response: {
      200: 'ListLanguageModelsResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of custom language models that match the specified criteria. If no criteria are specified, all custom language models are returned.</p> <p>To get detailed information about a specific custom language model, use the operation.</p>',
      operationId: 'ListLanguageModels',
    },
  })
