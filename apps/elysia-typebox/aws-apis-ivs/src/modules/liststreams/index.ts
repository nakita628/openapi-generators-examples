import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelArnSchema,
  ListStreamsResponseSchema,
  PaginationTokenSchema,
  StreamHealthSchema,
  StreamIdSchema,
  StreamListSchema,
  StreamStartTimeSchema,
  StreamStateSchema,
  StreamSummarySchema,
  StreamViewerCountSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListstreamsModel } from './model'

export const liststreams = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelArn: ChannelArnSchema,
    ListStreamsResponse: ListStreamsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    StreamHealth: StreamHealthSchema,
    StreamId: StreamIdSchema,
    StreamList: StreamListSchema,
    StreamStartTime: StreamStartTimeSchema,
    StreamState: StreamStateSchema,
    StreamSummary: StreamSummarySchema,
    StreamViewerCount: StreamViewerCountSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListStreams', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListstreamsModel.ListStreamsQuery,
    headers: ListstreamsModel.ListStreamsHeaders,
    body: ListstreamsModel.ListStreamsBody,
    response: {
      200: 'ListStreamsResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Gets summary information about live streams in your account, in the Amazon Web Services region where the API request is processed.',
      operationId: 'ListStreams',
    },
  })
