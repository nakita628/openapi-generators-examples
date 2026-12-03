import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  PutLabelRequestSchema,
  PutLabelResultSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  IdentifierSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadePutlabelModel } from './model'

export const xAmzTargetAwshawksnestservicefacadePutlabel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    PutLabelRequest: PutLabelRequestSchema,
    PutLabelResult: PutLabelResultSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    Identifier: IdentifierSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.PutLabel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadePutlabelModel.PutLabelHeaders,
    body: 'PutLabelRequest',
    response: {
      200: 'PutLabelResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Creates or updates label. A label classifies an event as fraudulent or legitimate. Labels are associated with event types and used to train supervised machine learning models in Amazon Fraud Detector. ',
      operationId: 'PutLabel',
    },
  })
