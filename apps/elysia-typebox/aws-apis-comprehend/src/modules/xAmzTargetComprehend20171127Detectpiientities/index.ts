import { Elysia } from 'elysia'
import {
  DetectPiiEntitiesRequestSchema,
  DetectPiiEntitiesResponseSchema,
  FloatSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LanguageCodeSchema,
  ListOfPiiEntitiesSchema,
  PiiEntitySchema,
  PiiEntityTypeSchema,
  StringSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DetectpiientitiesModel } from './model'

export const xAmzTargetComprehend20171127Detectpiientities = new Elysia()
  .model({
    DetectPiiEntitiesRequest: DetectPiiEntitiesRequestSchema,
    DetectPiiEntitiesResponse: DetectPiiEntitiesResponseSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    ListOfPiiEntities: ListOfPiiEntitiesSchema,
    PiiEntity: PiiEntitySchema,
    PiiEntityType: PiiEntityTypeSchema,
    String: StringSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DetectPiiEntities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DetectpiientitiesModel.DetectPiiEntitiesHeaders,
    body: 'DetectPiiEntitiesRequest',
    response: {
      200: 'DetectPiiEntitiesResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Inspects the input text for entities that contain personally identifiable information (PII) and returns information about them.',
      operationId: 'DetectPiiEntities',
    },
  })
