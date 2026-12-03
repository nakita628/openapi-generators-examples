import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  PutDetectorRequestSchema,
  PutDetectorResultSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  IdentifierSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadePutdetectorModel } from './model'

export const xAmzTargetAwshawksnestservicefacadePutdetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    PutDetectorRequest: PutDetectorRequestSchema,
    PutDetectorResult: PutDetectorResultSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    Identifier: IdentifierSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.PutDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadePutdetectorModel.PutDetectorHeaders,
    body: 'PutDetectorRequest',
    response: {
      200: 'PutDetectorResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Creates or updates a detector. ',
      operationId: 'PutDetector',
    },
  })
