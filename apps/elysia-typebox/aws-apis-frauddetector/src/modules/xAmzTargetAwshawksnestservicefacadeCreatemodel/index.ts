import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateModelRequestSchema,
  CreateModelResultSchema,
  InternalServerExceptionSchema,
  ModelTypeEnumSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  ModelIdentifierSchema,
  StringSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeCreatemodelModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeCreatemodel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateModelRequest: CreateModelRequestSchema,
    CreateModelResult: CreateModelResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ModelTypeEnum: ModelTypeEnumSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    ModelIdentifier: ModelIdentifierSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeCreatemodelModel.CreateModelHeaders,
    body: 'CreateModelRequest',
    response: {
      200: 'CreateModelResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Creates a model using the specified model type.',
      operationId: 'CreateModel',
    },
  })
