import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteLFTagResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { DeletelftagModel } from './model'

export const deletelftag = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteLFTagResponse: DeleteLFTagResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/DeleteLFTag', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletelftagModel.DeleteLFTagHeaders,
    body: DeletelftagModel.DeleteLFTagBody,
    response: {
      200: 'DeleteLFTagResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified LF-tag given a key name. If the input parameter tag key was not found, then the operation will throw an exception. When you delete an LF-tag, the <code>LFTagPolicy</code> attached to the LF-tag becomes invalid. If the deleted LF-tag was still assigned to any resource, the tag policy attach to the deleted LF-tag will no longer be applied to the resource.',
      operationId: 'DeleteLFTag',
    },
  })
