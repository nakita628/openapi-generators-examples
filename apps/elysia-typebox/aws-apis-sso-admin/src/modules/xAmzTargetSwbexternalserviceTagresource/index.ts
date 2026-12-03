import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TaggableResourceArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceTagresourceModel } from './model'

export const xAmzTargetSwbexternalserviceTagresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagResourceRequest: TagResourceRequestSchema,
    TagResourceResponse: TagResourceResponseSchema,
    TagValue: TagValueSchema,
    TaggableResourceArn: TaggableResourceArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SWBExternalService.TagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSwbexternalserviceTagresourceModel.TagResourceHeaders,
    body: 'TagResourceRequest',
    response: {
      200: 'TagResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'ThrottlingException',
      484: 'ValidationException',
      485: 'AccessDeniedException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Associates a set of tags with a specified resource.',
      operationId: 'TagResource',
    },
  })
