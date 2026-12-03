import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelArnSchema,
  ChannelNotBroadcastingSchema,
  GetStreamResponseSchema,
  PlaybackURLSchema,
  ResourceNotFoundExceptionSchema,
  StreamSchema,
  StreamHealthSchema,
  StreamIdSchema,
  StreamStartTimeSchema,
  StreamStateSchema,
  StreamViewerCountSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetstreamModel } from './model'

export const getstream = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelArn: ChannelArnSchema,
    ChannelNotBroadcasting: ChannelNotBroadcastingSchema,
    GetStreamResponse: GetStreamResponseSchema,
    PlaybackURL: PlaybackURLSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Stream: StreamSchema,
    StreamHealth: StreamHealthSchema,
    StreamId: StreamIdSchema,
    StreamStartTime: StreamStartTimeSchema,
    StreamState: StreamStateSchema,
    StreamViewerCount: StreamViewerCountSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/GetStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetstreamModel.GetStreamHeaders,
    body: GetstreamModel.GetStreamBody,
    response: {
      200: 'GetStreamResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ChannelNotBroadcasting',
    },
    detail: {
      tags: [],
      description: 'Gets information about the active (live) stream on a specified channel.',
      operationId: 'GetStream',
    },
  })
