import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  InvalidArgumentExceptionSchema,
  MessageTtlSecondsSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateSignalingChannelOutputSchema,
  VersionMismatchExceptionSchema,
} from '../../components/schemas'
import { UpdatesignalingchannelModel } from './model'

export const updatesignalingchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    MessageTtlSeconds: MessageTtlSecondsSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateSignalingChannelOutput: UpdateSignalingChannelOutputSchema,
    VersionMismatchException: VersionMismatchExceptionSchema,
  })
  .post('/updateSignalingChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatesignalingchannelModel.UpdateSignalingChannelHeaders,
    body: UpdatesignalingchannelModel.UpdateSignalingChannelBody,
    response: {
      200: 'UpdateSignalingChannelOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'AccessDeniedException',
      485: 'VersionMismatchException',
    },
    detail: {
      tags: [],
      description:
        "<p>Updates the existing signaling channel. This is an asynchronous operation and takes time to complete. </p> <p>If the <code>MessageTtlSeconds</code> value is updated (either increased or reduced), it only applies to new messages sent via this channel after it's been updated. Existing messages are still expired as per the previous <code>MessageTtlSeconds</code> value.</p>",
      operationId: 'UpdateSignalingChannel',
    },
  })
