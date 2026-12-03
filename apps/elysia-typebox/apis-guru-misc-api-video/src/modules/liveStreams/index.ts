import { Elysia, t } from 'elysia'
import {
  BadRequestSchema,
  LiveStreamSchema,
  LiveStreamCreatePayloadSchema,
  LiveStreamListResponseSchema,
  LiveStreamUpdatePayloadSchema,
  LiveStreamAssetsSchema,
  NotFoundSchema,
  PaginationSchema,
  PaginationLinkSchema,
} from '../../components/schemas'
import { LiveStreamsModel } from './model'

export const liveStreams = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    LiveStream: LiveStreamSchema,
    LiveStreamCreatePayload: LiveStreamCreatePayloadSchema,
    LiveStreamListResponse: LiveStreamListResponseSchema,
    LiveStreamUpdatePayload: LiveStreamUpdatePayloadSchema,
    LiveStreamAssets: LiveStreamAssetsSchema,
    NotFound: NotFoundSchema,
    Pagination: PaginationSchema,
    PaginationLink: PaginationLinkSchema,
  })
  .get('/live-streams', ({ query }) => { throw new Error('Not implemented') }, {
    query: LiveStreamsModel.GETLiveStreamsQuery,
    response: { 200: 'LiveStreamListResponse' },
    detail: {
      tags: ['Live'],
      summary: 'List all live streams',
      description:
        'With no parameters added to the url, this will return all livestreams. Query by name or key to limit the list.',
      operationId: 'GET_live-streams',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/live-streams', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LiveStreamCreatePayload',
    response: { 200: 'LiveStream', 400: 'BadRequest' },
    detail: {
      tags: ['Live'],
      summary: 'Create live stream',
      description:
        "A live stream will give you the 'connection point' to RTMP your video stream to api.video. It will also give you the details for viewers to watch the same livestream.  The public=false 'private livestream' is available as a BETA feature, and should be limited to livestreams of 3,000 viewers or fewer. See our [Live Stream Tutorial](https://api.video/blog/tutorials/live-stream-tutorial) for a walkthrough of this API with OBS. Your RTMP endpoint for the livestream is rtmp://broadcast.api.video/s/{streamKey}\nTutorials that [create live streams](https://api.video/blog/endpoints/live-create).",
      operationId: 'POST_live-streams',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/live-streams/:liveStreamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LiveStreamsModel.GETLiveStreamsLiveStreamIdParams,
    response: { 200: 'LiveStream' },
    detail: {
      tags: ['Live'],
      summary: 'Show live stream',
      description:
        "Supply a LivestreamId, and you'll get all the details for streaming into, and watching the livestream. Tutorials that use the [show livestream endpoint](https://api.video/blog/endpoints/live-stream-status).",
      operationId: 'GET_live-streams-liveStreamId',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/live-streams/:liveStreamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LiveStreamsModel.DELETELiveStreamsLiveStreamIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Live'],
      summary: 'Delete a live stream',
      operationId: 'DELETE_live-streams-liveStreamId',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/live-streams/:liveStreamId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LiveStreamsModel.PATCHLiveStreamsLiveStreamIdParams,
    body: 'LiveStreamUpdatePayload',
    response: { 200: 'LiveStream', 400: 'BadRequest' },
    detail: {
      tags: ['Live'],
      summary: 'Update a live stream',
      description:
        "Use this endpoint to update the player, or to turn recording on/off (saving a copy of the livestream). NOTE: If the livestream is actively streaming, changing the recording status will only affect the NEXT stream.    The public=false 'private livestream' is available as a BETA feature, and should be limited to livestreams of 3,000 viewers or fewer.",
      operationId: 'PATCH_live-streams-liveStreamId',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/live-streams/:liveStreamId/thumbnail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LiveStreamsModel.POSTLiveStreamsLiveStreamIdThumbnailParams,
    body: LiveStreamsModel.POSTLiveStreamsLiveStreamIdThumbnailBody,
    response: { 201: 'LiveStream', 400: 'BadRequest', 404: 'NotFound' },
    detail: {
      tags: ['Live'],
      summary: 'Upload a thumbnail',
      description:
        'Upload an image to use as a backdrop for your livestream. Tutorials that [update live stream thumbnails](https://api.video/blog/endpoints/live-upload-a-thumbnail).',
      operationId: 'POST_live-streams-liveStreamId-thumbnail',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/live-streams/:liveStreamId/thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: LiveStreamsModel.DELETELiveStreamsLiveStreamIdThumbnailParams,
    response: { 200: 'LiveStream', 404: 'NotFound' },
    detail: {
      tags: ['Live'],
      summary: 'Delete a thumbnail',
      description: 'Send the unique identifier for a live stream to delete it from the system.',
      operationId: 'DELETE_live-streams-liveStreamId-thumbnail',
      security: [{ bearerAuth: [] }],
    },
  })
