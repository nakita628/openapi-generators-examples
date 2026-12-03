import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LFTagValueSchema,
  OperationTimeoutExceptionSchema,
  UpdateLFTagResponseSchema,
} from '../../components/schemas'
import { UpdatelftagModel } from './model'

export const updatelftag = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LFTagValue: LFTagValueSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    UpdateLFTagResponse: UpdateLFTagResponseSchema,
  })
  .post('/UpdateLFTag', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatelftagModel.UpdateLFTagHeaders,
    body: UpdatelftagModel.UpdateLFTagBody,
    response: {
      200: 'UpdateLFTagResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ConcurrentModificationException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Updates the list of possible values for the specified LF-tag key. If the LF-tag does not exist, the operation throws an EntityNotFoundException. The values in the delete key values will be deleted from list of possible values. If any value in the delete key values is attached to a resource, then API errors out with a 400 Exception - "Update not allowed". Untag the attribute before deleting the LF-tag key\'s value. ',
      operationId: 'UpdateLFTag',
    },
  })
