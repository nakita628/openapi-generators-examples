import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServiceExceptionSchema,
  PutResourcePolicyResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { PutresourcepolicyModel } from './model'

export const putresourcepolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutresourcepolicyModel.PutResourcePolicyHeaders,
    body: PutresourcepolicyModel.PutResourcePolicyBody,
    response: {
      200: 'PutResourcePolicyResponse',
      480: 'InternalServiceException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Attaches a resource-based policy to an Entity. Examples of an entity include: <code>AmiProduct</code> and <code>ContainerProduct</code>.',
      operationId: 'PutResourcePolicy',
    },
  })
