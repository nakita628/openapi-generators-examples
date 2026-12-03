import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BaseModelNameSchema,
  CLMLanguageCodeSchema,
  ConflictExceptionSchema,
  CreateLanguageModelRequestSchema,
  CreateLanguageModelResponseSchema,
  DataAccessRoleArnSchema,
  InputDataConfigSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  ModelNameSchema,
  ModelStatusSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UriSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeCreatelanguagemodelModel } from './model'

export const xAmzTargetTranscribeCreatelanguagemodel = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BaseModelName: BaseModelNameSchema,
    CLMLanguageCode: CLMLanguageCodeSchema,
    ConflictException: ConflictExceptionSchema,
    CreateLanguageModelRequest: CreateLanguageModelRequestSchema,
    CreateLanguageModelResponse: CreateLanguageModelResponseSchema,
    DataAccessRoleArn: DataAccessRoleArnSchema,
    InputDataConfig: InputDataConfigSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ModelName: ModelNameSchema,
    ModelStatus: ModelStatusSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Uri: UriSchema,
  })
  .post('/#X-Amz-Target=Transcribe.CreateLanguageModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeCreatelanguagemodelModel.CreateLanguageModelHeaders,
    body: 'CreateLanguageModelRequest',
    response: {
      200: 'CreateLanguageModelResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new custom language model.</p> <p>When creating a new custom language model, you must specify:</p> <ul> <li> <p>If you want a Wideband (audio sample rates over 16,000 Hz) or Narrowband (audio sample rates under 16,000 Hz) base model</p> </li> <li> <p>The location of your training and tuning files (this must be an Amazon S3 URI)</p> </li> <li> <p>The language of your model</p> </li> <li> <p>A unique name for your model</p> </li> </ul>',
      operationId: 'CreateLanguageModel',
    },
  })
