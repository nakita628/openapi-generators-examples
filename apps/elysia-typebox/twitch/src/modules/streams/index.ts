import { Elysia, t } from 'elysia'
import {
  CreateStreamMarkerBodySchema,
  CreateStreamMarkerResponseSchema,
  GetFollowedStreamsResponseSchema,
  GetStreamKeyResponseSchema,
  GetStreamMarkersResponseSchema,
  GetStreamTagsResponseSchema,
  GetStreamsResponseSchema,
  StreamSchema,
  StreamMarkerCreatedSchema,
  StreamMarkersSchema,
  StreamTagSchema,
} from '../../components/schemas'
import { StreamsModel } from './model'

export const streams = new Elysia()
  .model({
    CreateStreamMarkerBody: CreateStreamMarkerBodySchema,
    CreateStreamMarkerResponse: CreateStreamMarkerResponseSchema,
    GetFollowedStreamsResponse: GetFollowedStreamsResponseSchema,
    GetStreamKeyResponse: GetStreamKeyResponseSchema,
    GetStreamMarkersResponse: GetStreamMarkersResponseSchema,
    GetStreamTagsResponse: GetStreamTagsResponseSchema,
    GetStreamsResponse: GetStreamsResponseSchema,
    Stream: StreamSchema,
    StreamMarkerCreated: StreamMarkerCreatedSchema,
    StreamMarkers: StreamMarkersSchema,
    StreamTag: StreamTagSchema,
  })
  .get('/streams/key', ({ query }) => { throw new Error('Not implemented') }, {
    query: StreamsModel.getStreamKeyQuery,
    response: { 200: 'GetStreamKeyResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Streams'],
      summary: 'Gets the channel’s stream key.',
      description:
        'Gets the channel’s stream key.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:stream\\_key** scope.',
      operationId: 'get-stream-key',
      security: [{ twitch_auth: ['channel:read:stream_key'] }],
    },
  })
  .get('/streams', ({ query }) => { throw new Error('Not implemented') }, {
    query: StreamsModel.getStreamsQuery,
    response: { 200: 'GetStreamsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Streams'],
      summary: 'Gets a list of all streams.',
      description:
        'Gets a list of all streams. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-streams',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/streams/followed', ({ query }) => { throw new Error('Not implemented') }, {
    query: StreamsModel.getFollowedStreamsQuery,
    response: { 200: 'GetFollowedStreamsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Streams'],
      summary: 'Gets the list of broadcasters that the user follows and that are streaming live.',
      description:
        'Gets the list of broadcasters that the user follows and that are streaming live.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:follows** scope.',
      operationId: 'get-followed-streams',
      security: [{ twitch_auth: ['user:read:follows'] }],
    },
  })
  .get('/streams/markers', ({ query }) => { throw new Error('Not implemented') }, {
    query: StreamsModel.getStreamMarkersQuery,
    response: {
      200: 'GetStreamMarkersResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Streams'],
      summary:
        'Gets a list of markers from the user’s most recent stream or from the specified VOD/video.',
      description:
        'Gets a list of markers from the user’s most recent stream or from the specified VOD/video. A marker is an arbitrary point in a live stream that the broadcaster or editor marked, so they can return to that spot later to create video highlights. For more information on these features, see [Creating Highlights and Stream Markers](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:broadcast** or **channel:manage:broadcast** scope.',
      operationId: 'get-stream-markers',
      security: [{ twitch_auth: ['user:read:broadcast', 'channel:manage:broadcast'] }],
    },
  })
  .post('/streams/markers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateStreamMarkerBody',
    response: {
      200: 'CreateStreamMarkerResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Streams'],
      summary: 'Adds a marker to a live stream.',
      description:
        'Adds a marker to a live stream. A marker is an arbitrary point in a live stream that the broadcaster or editor wants to mark, so they can return to that spot later to create video highlights. For more information on these features, see [Creating Highlights and Stream Markers](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n\nYou may not add markers:\n\n* If the stream is not live.\n* If the stream has not enabled video on demand (VOD).\n* If the stream is a rerun of a past broadcast.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:broadcast** scope.',
      operationId: 'create-stream-marker',
      security: [{ twitch_auth: ['channel:manage:broadcast'] }],
    },
  })
  .get('/streams/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: StreamsModel.getStreamTagsQuery,
    response: { 200: 'GetStreamTagsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Tags'],
      summary:
        'Gets the list of stream tags that the broadcaster or Twitch added to their channel.',
      description:
        '**IMPORTANT** Twitch is moving from Twitch-defined tags to channel-defined tags. **IMPORTANT** As of February 28, 2023, this endpoint returns an empty array. On July 13, 2023, it will return a 410 response. If you use this endpoint, please update your code to use [Get Channel Information](https://dev.twitch.tv/docs/api/reference#get-channel-information).\n\nGets the list of stream tags that the broadcaster or Twitch added to their channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-stream-tags',
      security: [{ twitch_auth: [] }],
    },
  })
