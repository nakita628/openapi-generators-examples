import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteResourcePolicyOutputSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeleteresourcepolicyModel } from './model'

export const deleteresourcepolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteResourcePolicyOutput: DeleteResourcePolicyOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/deleteResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    body: DeleteresourcepolicyModel.DeleteResourcePolicyBody,
    response: {
      200: 'DeleteResourcePolicyOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the resource policy that Resource Access Manager uses to share your Incident Manager resource.',
      operationId: 'DeleteResourcePolicy',
    },
  })
