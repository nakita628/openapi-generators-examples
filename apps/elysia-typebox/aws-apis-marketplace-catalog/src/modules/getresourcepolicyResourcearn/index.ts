import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetResourcePolicyResponseSchema,
  InternalServiceExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourcePolicyJsonSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetresourcepolicyResourcearnModel } from './model'

export const getresourcepolicyResourcearn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetResourcePolicyResponse: GetResourcePolicyResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourcePolicyJson: ResourcePolicyJsonSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/GetResourcePolicy#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GetresourcepolicyResourcearnModel.GetResourcePolicyQuery,
    headers: GetresourcepolicyResourcearnModel.GetResourcePolicyHeaders,
    response: {
      200: 'GetResourcePolicyResponse',
      480: 'InternalServiceException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Gets a resource-based policy of an Entity that is identified by its resource ARN.',
      operationId: 'GetResourcePolicy',
    },
  })
