import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestSchema,
  LiveStreamSchema,
  LiveStreamCreatePayloadSchema,
  LiveStreamListResponseSchema,
  LiveStreamThumbnailUploadPayloadSchema,
  LiveStreamUpdatePayloadSchema,
  NotFoundSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const liveStreamsHandler = new Hono()
  .get(
    '/live-streams',
    describeRoute({
      description:
        'With no parameters added to the url, this will return all livestreams. Query by name or key to limit the list.',
      operationId: 'GET_live-streams',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        assets: {
                          hls: 'https://live.api.video/li400mYKSgQ6xs7taUeSaEKr.m3u8',
                          iframe:
                            '<iframe src="https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                          player: 'https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr',
                          thumbnail:
                            'https://cdn.api.video/live/li400mYKSgQ6xs7taUeSaEKr/thumbnail.jpg',
                        },
                        broadcasting: false,
                        createdAt: '2020-01-31T10:17:47+00:00',
                        liveStreamId: 'li400mYKSgQ6xs7taUeSaEKr',
                        name: 'Live Stream From the browser',
                        public: true,
                        record: true,
                        streamKey: '30087931-229e-42cf-b5f9-e91bcc1f7332',
                        updatedAt: '2020-03-09T13:19:43+00:00',
                      },
                      {
                        assets: {
                          hls: 'https://live.api.video/li4pqNqGUkhKfWcBGpZVLRY5.m3u8',
                          iframe:
                            '<iframe src="https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                          player: 'https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5',
                          thumbnail:
                            'https://cdn.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5/thumbnail.jpg',
                        },
                        broadcasting: false,
                        createdAt: '2020-07-29T10:45:35+00:00',
                        liveStreamId: 'li4pqNqGUkhKfWcBGpZVLRY5',
                        name: 'Live From New York',
                        public: true,
                        record: true,
                        streamKey: 'cc1b4df0-d1c5-4064-a8f9-9f0368385135',
                        updatedAt: '2020-07-29T10:45:35+00:00',
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 19,
                      itemsTotal: 19,
                      links: [
                        { rel: 'self', uri: '/live-streams?currentPage=1&pageSize=25' },
                        { rel: 'first', uri: '/live-streams?currentPage=1&pageSize=25' },
                        { rel: 'last', uri: '/live-streams?currentPage=1&pageSize=25' },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LiveStreamListResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List all live streams',
      tags: ['Live'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          streamKey: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          sortBy: Type.Optional(Type.String()),
          sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          currentPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/live-streams',
    describeRoute({
      description:
        "A live stream will give you the 'connection point' to RTMP your video stream to api.video. It will also give you the details for viewers to watch the same livestream.  The public=false 'private livestream' is available as a BETA feature, and should be limited to livestreams of 3,000 viewers or fewer. See our [Live Stream Tutorial](https://api.video/blog/tutorials/live-stream-tutorial) for a walkthrough of this API with OBS. Your RTMP endpoint for the livestream is rtmp://broadcast.api.video/s/{streamKey}\nTutorials that [create live streams](https://api.video/blog/endpoints/live-create).",
      operationId: 'POST_live-streams',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://live.api.video/li4pqNqGUkhKfWcBGpZVLRY5.m3u8',
                      iframe:
                        '<iframe src="https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      player: 'https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5',
                      thumbnail:
                        'https://cdn.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5/thumbnail.jpg',
                    },
                    broadcasting: false,
                    createdAt: '2020-07-29T10:45:35+00:00',
                    liveStreamId: 'li4pqNqGUkhKfWcBGpZVLRY5',
                    name: 'Live From New York',
                    public: true,
                    record: true,
                    streamKey: 'cc1b4df0-d1c5-4064-a8f9-9f0368385135',
                    updatedAt: '2020-07-29T10:45:35+00:00',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LiveStreamSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
          description: 'Bad Request',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create live stream',
      tags: ['Live'],
    }),
    validator('json', toStandardSchemaV1(LiveStreamCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/live-streams/:liveStreamId',
    describeRoute({
      description:
        "Supply a LivestreamId, and you'll get all the details for streaming into, and watching the livestream. Tutorials that use the [show livestream endpoint](https://api.video/blog/endpoints/live-stream-status).",
      operationId: 'GET_live-streams-liveStreamId',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://live.api.video/li400mYKSgQ6xs7taUeSaEKr.m3u8',
                      iframe:
                        '<iframe src="https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      player: 'https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr',
                      thumbnail:
                        'https://cdn.api.video/live/li400mYKSgQ6xs7taUeSaEKr/thumbnail.jpg',
                    },
                    broadcasting: false,
                    createdAt: '2020-01-31T10:17:47+00:00',
                    liveStreamId: 'li400mYKSgQ6xs7taUeSaEKr',
                    name: 'Live Stream From the browser',
                    public: true,
                    record: true,
                    streamKey: '30087931-229e-42cf-b5f9-e91bcc1f7332',
                    updatedAt: '2020-03-09T13:19:43+00:00',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LiveStreamSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Show live stream',
      tags: ['Live'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ liveStreamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId',
    describeRoute({
      operationId: 'DELETE_live-streams-liveStreamId',
      responses: { '204': { description: 'No Content' } },
      security: [{ bearerAuth: [] }],
      summary: 'Delete a live stream',
      tags: ['Live'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ liveStreamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/live-streams/:liveStreamId',
    describeRoute({
      description:
        "Use this endpoint to update the player, or to turn recording on/off (saving a copy of the livestream). NOTE: If the livestream is actively streaming, changing the recording status will only affect the NEXT stream.    The public=false 'private livestream' is available as a BETA feature, and should be limited to livestreams of 3,000 viewers or fewer.",
      operationId: 'PATCH_live-streams-liveStreamId',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://live.api.video/li400mYKSgQ6xs7taUeSaEKr.m3u8',
                      iframe:
                        '<iframe src="https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      player: 'https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr',
                      thumbnail:
                        'https://cdn.api.video/live/li400mYKSgQ6xs7taUeSaEKr/thumbnail.jpg',
                    },
                    broadcasting: false,
                    createdAt: '2020-01-31T10:17:47+00:00',
                    liveStreamId: 'li400mYKSgQ6xs7taUeSaEKr',
                    name: 'Live Stream From the browser',
                    public: true,
                    record: true,
                    streamKey: '30087931-229e-42cf-b5f9-e91bcc1f7332',
                    updatedAt: '2020-03-09T13:19:43+00:00',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LiveStreamSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
          description: 'Bad Request',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update a live stream',
      tags: ['Live'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ liveStreamId: Type.String() }))),
    validator('json', toStandardSchemaV1(LiveStreamUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/live-streams/:liveStreamId/thumbnail',
    describeRoute({
      description:
        'Upload an image to use as a backdrop for your livestream. Tutorials that [update live stream thumbnails](https://api.video/blog/endpoints/live-upload-a-thumbnail).',
      operationId: 'POST_live-streams-liveStreamId-thumbnail',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveStreamSchema)) },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'file',
                    status: 400,
                    title: 'Only [jpeg, jpg, JPG, JPEG] extensions are supported.',
                    type: 'https://docs.api.video/docs/fileextension',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(BadRequestSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'liveStreamId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Upload a thumbnail',
      tags: ['Live'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ liveStreamId: Type.String() }))),
    validator('form', toStandardSchemaV1(LiveStreamThumbnailUploadPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId/thumbnail',
    describeRoute({
      description: 'Send the unique identifier for a live stream to delete it from the system.',
      operationId: 'DELETE_live-streams-liveStreamId-thumbnail',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LiveStreamSchema)) },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'liveStreamId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Delete a thumbnail',
      tags: ['Live'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ liveStreamId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
