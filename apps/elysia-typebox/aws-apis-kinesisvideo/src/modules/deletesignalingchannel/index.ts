import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  DeleteSignalingChannelOutputSchema,
  InvalidArgumentExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  VersionMismatchExceptionSchema,
} from '../../components/schemas'
import { DeletesignalingchannelModel } from './model'

export const deletesignalingchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    DeleteSignalingChannelOutput: DeleteSignalingChannelOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    VersionMismatchException: VersionMismatchExceptionSchema,
  })
  .post('/deleteSignalingChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletesignalingchannelModel.DeleteSignalingChannelHeaders,
    body: DeletesignalingchannelModel.DeleteSignalingChannelBody,
    response: {
      200: 'DeleteSignalingChannelOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
      484: 'VersionMismatchException',
      485: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        "Deletes a specified signaling channel. <code>DeleteSignalingChannel</code> is an asynchronous operation. If you don't specify the channel's current version, the most recent version is deleted.",
      operationId: 'DeleteSignalingChannel',
    },
  })
