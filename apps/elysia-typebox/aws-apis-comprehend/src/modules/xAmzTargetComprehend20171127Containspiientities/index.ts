import { Elysia } from 'elysia'
import {
  ContainsPiiEntitiesRequestSchema,
  ContainsPiiEntitiesResponseSchema,
  EntityLabelSchema,
  FloatSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LanguageCodeSchema,
  ListOfEntityLabelsSchema,
  PiiEntityTypeSchema,
  StringSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127ContainspiientitiesModel } from './model'

export const xAmzTargetComprehend20171127Containspiientities = new Elysia()
  .model({
    ContainsPiiEntitiesRequest: ContainsPiiEntitiesRequestSchema,
    ContainsPiiEntitiesResponse: ContainsPiiEntitiesResponseSchema,
    EntityLabel: EntityLabelSchema,
    Float: FloatSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    ListOfEntityLabels: ListOfEntityLabelsSchema,
    PiiEntityType: PiiEntityTypeSchema,
    String: StringSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.ContainsPiiEntities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127ContainspiientitiesModel.ContainsPiiEntitiesHeaders,
    body: 'ContainsPiiEntitiesRequest',
    response: {
      200: 'ContainsPiiEntitiesResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Analyzes input text for the presence of personally identifiable information (PII) and returns the labels of identified PII entity types such as name, address, bank account number, or phone number.',
      operationId: 'ContainsPiiEntities',
    },
  })
