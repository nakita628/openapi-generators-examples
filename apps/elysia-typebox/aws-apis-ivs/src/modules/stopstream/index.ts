import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelNotBroadcastingSchema,
  ResourceNotFoundExceptionSchema,
  StopStreamResponseSchema,
  StreamUnavailableSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { StopstreamModel } from './model'

export const stopstream = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelNotBroadcasting: ChannelNotBroadcastingSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopStreamResponse: StopStreamResponseSchema,
    StreamUnavailable: StreamUnavailableSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/StopStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StopstreamModel.StopStreamHeaders,
    body: StopstreamModel.StopStreamBody,
    response: {
      200: 'StopStreamResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ChannelNotBroadcasting',
      484: 'StreamUnavailable',
    },
    detail: {
      tags: [],
      description:
        '<p>Disconnects the incoming RTMPS stream for the specified channel. Can be used in conjunction with <a>DeleteStreamKey</a> to prevent further streaming to a channel.</p> <note> <p>Many streaming client-software libraries automatically reconnect a dropped RTMPS session, so to stop the stream permanently, you may want to first revoke the <code>streamKey</code> attached to the channel.</p> </note>',
      operationId: 'StopStream',
    },
  })
