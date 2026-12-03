import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteResourcePolicyResponseSchema,
  GetResourcePolicyResponseSchema,
  InternalServerExceptionSchema,
  PutResourcePolicyResponseSchema,
  ResourcePolicyDocumentSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ResourcePolicyModel } from './model'

export const resourcePolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteResourcePolicyResponse: DeleteResourcePolicyResponseSchema,
    GetResourcePolicyResponse: GetResourcePolicyResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
    ResourcePolicyDocument: ResourcePolicyDocumentSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/resource-policy/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcePolicyModel.GetResourcePolicyParams,
    headers: ResourcePolicyModel.GetResourcePolicyHeaders,
    response: {
      200: 'GetResourcePolicyResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Returns information about a resource policy.',
      operationId: 'GetResourcePolicy',
    },
  })
  .post('/resource-policy/:resourceArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ResourcePolicyModel.PutResourcePolicyParams,
    headers: ResourcePolicyModel.PutResourcePolicyHeaders,
    body: ResourcePolicyModel.PutResourcePolicyBody,
    response: {
      200: 'PutResourcePolicyResponse',
      480: 'ValidationException',
      481: 'ServiceQuotaExceededException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'ThrottlingException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Creates or updates a resource policy.',
      operationId: 'PutResourcePolicy',
    },
  })
  .delete('/resource-policy/:resourceArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcePolicyModel.DeleteResourcePolicyParams,
    headers: ResourcePolicyModel.DeleteResourcePolicyHeaders,
    response: {
      200: 'DeleteResourcePolicyResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ConflictException',
      483: 'ThrottlingException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a resource policy for the specified resource. This revokes the access of the principals specified in the resource policy.',
      operationId: 'DeleteResourcePolicy',
    },
  })
