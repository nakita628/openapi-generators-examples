import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeletePlaybackKeyPairResponseSchema,
  PendingVerificationSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeleteplaybackkeypairModel } from './model'

export const deleteplaybackkeypair = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeletePlaybackKeyPairResponse: DeletePlaybackKeyPairResponseSchema,
    PendingVerification: PendingVerificationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeletePlaybackKeyPair', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteplaybackkeypairModel.DeletePlaybackKeyPairHeaders,
    body: DeleteplaybackkeypairModel.DeletePlaybackKeyPairBody,
    response: {
      200: 'DeletePlaybackKeyPairResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'PendingVerification',
    },
    detail: {
      tags: [],
      description:
        'Deletes a specified authorization key pair. This invalidates future viewer tokens generated using the key pair’s <code>privateKey</code>. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
      operationId: 'DeletePlaybackKeyPair',
    },
  })
