import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteResourcePolicyResponseSchema,
  InternalServiceExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeleteresourcepolicyResourcearnModel } from './model'

export const deleteresourcepolicyResourcearn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteResourcePolicyResponse: DeleteResourcePolicyResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .delete('/DeleteResourcePolicy#resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeleteresourcepolicyResourcearnModel.DeleteResourcePolicyQuery,
    headers: DeleteresourcepolicyResourcearnModel.DeleteResourcePolicyHeaders,
    response: {
      200: 'DeleteResourcePolicyResponse',
      480: 'InternalServiceException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a resource-based policy on an Entity that is identified by its resource ARN.',
      operationId: 'DeleteResourcePolicy',
    },
  })
