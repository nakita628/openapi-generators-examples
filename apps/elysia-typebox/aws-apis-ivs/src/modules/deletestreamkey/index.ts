import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  PendingVerificationSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeletestreamkeyModel } from './model'

export const deletestreamkey = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    PendingVerification: PendingVerificationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeleteStreamKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletestreamkeyModel.DeleteStreamKeyHeaders,
    body: DeletestreamkeyModel.DeleteStreamKeyBody,
    response: {
      204: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'PendingVerification',
    },
    detail: {
      tags: [],
      description:
        'Deletes the stream key for the specified ARN, so it can no longer be used to stream.',
      operationId: 'DeleteStreamKey',
    },
  })
