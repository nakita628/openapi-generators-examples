import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BadRequestSchema,
  CaptionsListResponseSchema,
  CaptionsUpdatePayloadSchema,
  CaptionsUploadPayloadSchema,
  ChapterSchema,
  ChaptersListResponseSchema,
  ChaptersUpdatePayloadSchema,
  NotFoundSchema,
  SubtitleSchema,
  VideoSchema,
  VideoCreatePayloadSchema,
  VideoThumbnailPickPayloadSchema,
  VideoThumbnailUploadPayloadSchema,
  VideoUpdatePayloadSchema,
  VideoUploadPayloadSchema,
  VideosListResponseSchema,
  VideostatusSchema,
} from '../components'

export const videosHandler = new Hono()
  .get(
    '/videos',
    describeRoute({
      description:
        'Requests to this endpoint return a list of your videos (with all their details). With no parameters added to this query, the API returns all videos. You can filter what videos the API returns using the parameters described below.  We have [several tutorials](https://api.video/blog/endpoints/video-list) that demonstrate this endpoint.',
      operationId: 'LIST-videos',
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
                          hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                          iframe:
                            '<iframe src="//embed.api.video/c188ed58-3403-46a2-b91b-44603d10b2c9?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                          mp4: 'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
                          player:
                            'https://embed.api.video/c188ed58-3403-46a2-b91b-44603d10b2c9?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                          thumbnail:
                            'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                        },
                        description: 'An amazing video explaining the string theory',
                        metadata: [
                          { key: 'Author', value: 'John Doe' },
                          { key: 'Format', value: 'Tutorial' },
                        ],
                        mp4Support: true,
                        panoramic: false,
                        playerId: 'pl45KFKdlddgk654dspkze',
                        public: false,
                        publishedAt: '2019-12-16T08:25:51+00:00',
                        source: { uri: '/videos/c188ed58-3403-46a2-b91b-44603d10b2c9/source' },
                        tags: ['maths', 'string theory', 'video'],
                        title: 'Maths video',
                        updateddAt: '2019-12-16T08:48:49+00:00',
                        videoId: 'vi4k0jvEUuaTdRAEjQ4Prklg',
                      },
                      {
                        assets: {
                          hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                          iframe:
                            '<iframe src="//embed.api.video/1b9d6ae8-8f57-4b6d-8552-d636926b4f5f?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                          player:
                            'https://embed.api.video/1b9d6ae8-8f57-4b6d-8552-d636926b4f5f?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                          thumbnail:
                            'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                        },
                        description: 'A description for your video.',
                        metadata: [
                          { key: 'Author', value: 'John Doe' },
                          { key: 'Science Fiction', value: 'Cyberpunk' },
                          { key: 'Technology', value: 'Computers' },
                        ],
                        mp4Support: true,
                        panoramic: false,
                        public: false,
                        publishedAt: '2019-12-16T08:25:51+00:00',
                        source: { uri: '/videos/1b9d6ae8-8f57-4b6d-8552-d636926b4f5f/source' },
                        tags: ['books', 'short stories'],
                        title: 'Video Title',
                        updateddAt: '2019-12-16T08:48:49+00:00',
                        videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                      },
                      {
                        assets: {
                          hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                          iframe:
                            '<iframe src="//embed.api.video/73129412-e320-4b93-99f6-59a85e3cedcd?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                          player:
                            'https://embed.api.video/73129412-e320-4b93-99f6-59a85e3cedcd?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                          thumbnail:
                            'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                        },
                        description: 'A brief description of the video.',
                        metadata: [{ key: 'Length', value: 'Short' }],
                        mp4Support: true,
                        panoramic: false,
                        playerId: 'pl45KFKdlddgk654dspkze',
                        public: false,
                        publishedAt: '2019-12-16T08:25:51+00:00',
                        source: { uri: '/videos/73129412-e320-4b93-99f6-59a85e3cedcd/source' },
                        tags: ['General', 'Videos'],
                        title: 'My Video Title',
                        updateddAt: '2019-12-16T08:48:49+00:00',
                        videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 11,
                      itemsTotal: 11,
                      links: [
                        { rel: 'self', uri: 'https://ws.api.video/videos?currentPage=1' },
                        { rel: 'first', uri: 'https://ws.api.video/videos?currentPage=1' },
                        { rel: 'last', uri: 'https://ws.api.video/videos?currentPage=1' },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideosListResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'page',
                    problems: [
                      {
                        name: 'page',
                        range: { min: 1 },
                        title: 'This parameter is out of the allowed range of values.',
                      },
                      {
                        name: 'pageSize',
                        range: { max: 100, min: 10 },
                        title: 'This parameter is out of the allowed range of values.',
                      },
                    ],
                    range: { min: 1 },
                    status: 400,
                    title: 'This parameter is out of the allowed range of values.',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List all videos',
      tags: ['Videos'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          description: Schema.optionalKey(Schema.String),
          liveStreamId: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.String),
          currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos',
    describeRoute({
      description:
        'To create a video, you create its container&parameters first, before adding the video file (exception - when using an existing HTTP source).\n* Videos are public by default. [Learn about Private videos](https://api.video/blog/tutorials/tutorial-private-videos)\n* Up to 6 responsive video streams will be created (from 240p to 4k)\n* Mp4 encoded versions are created at the highest quality (max 1080p) by default.\n* Panoramic videos are for videos recorded in 360 degrees.  You can toggle this after your 360 video upload.\n* Searchable parameters: title, description, tags and metadata\n\n ```shell\n$ curl https://ws.api.video/videos \\ -H \'Authorization: Bearer {access_token} \\ -d \'{"title":"My video", \n     "description":"so many details",\n     "mp4Support":true\n}\'\n```  \n\n## add an URL to upload on creation\nYou can also create a video directly from a video hosted on a third-party server by giving its URI in `source` parameter:\n```shell\n$ curl https://ws.api.video/videos \\\n-H \'Authorization: Bearer {access_token} \\\n-d \'{"source":"http://uri/to/video.mp4", "title":"My video"}\'\n```\n\nIn this case, the service will respond `202 Accepted` and ingest the video asynchronously.\n## Track users with Dynamic Metadata\nMetadata values can be a key:value where the values are predefined, but Dynamic metadata allows you to enter *any* value for a defined key.  To defined a dynamic metadata pair use:\n``` "metadata":[{"dynamicKey": "__dynamicKey__"}] ```\n\nThe double underscore on both sides of the value allows any variable to be added for a given video session. Added the the url you might have:\n``` <iframe type="text/html" src="https://embed.api.video/vod/vi6QvU9dhYCzW3BpPvPsZUa8?metadata[classUserName]=Doug" width="960" height="320" frameborder="0" scrollling="no"></iframe> ```\n\n\nThis video session will be tagged as watched by Doug - allowing for in-depth analysis on how each viewer interacts with the videos.\n### We have tutorials on:\n* [Creating and uploading videos](https://api.video/blog/tutorials/video-upload-tutorial)\n* [Uploading large videos](https://api.video/blog/tutorials/video-upload-tutorial-large-videos)\n\n\n* [Using tags with videos](https://api.video/blog/tutorials/video-tagging-best-practices)\n* [Private videos](https://api.video/blog/tutorials/tutorial-private-videos)\n* [Using Dynamic Metadata](https://api.video/blog/tutorials/dynamic-metadata)\n\n* Full list of [tutorials](https://api.video/blog/endpoints/video-create) that demonstrate this endpoint.\n',
      operationId: 'POST-video',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                      iframe:
                        '<iframe src="//embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      mp4: 'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
                      player:
                        'https://embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                      thumbnail:
                        'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                    },
                    description: 'An amazing video explaining the string theory',
                    metadata: [
                      { key: 'Author', value: 'John Doe' },
                      { key: 'Format', value: 'Tutorial' },
                    ],
                    mp4Support: true,
                    panoramic: false,
                    playerId: 'pl4k0jvEUuaTdRAEjQ4Jfrgz',
                    public: false,
                    publishedAt: '4665-07-14T23:36:18.598Z',
                    source: { uri: '/videos/vi4k0jvEUuaTdRAEjQ4Jfrgz/source' },
                    tags: ['maths', 'string theory', 'video'],
                    title: 'Maths video',
                    videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VideoSchema)) },
          },
          description: 'Accepted',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'title',
                    problems: [
                      {
                        name: 'title',
                        title: 'This attribute is required.',
                        type: 'https://docs.api.video/docs/attributerequired',
                      },
                      {
                        name: 'scheduledAt',
                        title: 'This attribute must be a ISO8601 date.',
                        type: 'https://docs.api.video/docs/attributeinvalid',
                      },
                      {
                        name: 'tags',
                        title: 'This attribute must be an array.',
                        type: 'https://docs.api.video/docs/attributeinvalid',
                      },
                      {
                        name: 'metadata',
                        title: 'This attribute must be an array.',
                        type: 'https://docs.api.video/docs/attributeinvalid',
                      },
                    ],
                    status: 400,
                    title: 'This attribute is required.',
                    type: 'https://docs.api.video/docs/attributerequired',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create a video',
      tags: ['Videos'],
    }),
    validator('json', Schema.toStandardSchemaV1(VideoCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId',
    describeRoute({
      description:
        'This call provides the same JSON information provided on video creation. For private videos, it will generate a unique token url. Use this to retrieve any details you need about a video, or set up a private viewing URL. Tutorials using [video GET](https://api.video/blog/endpoints/video-get).',
      operationId: 'GET-video',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                      iframe:
                        '<iframe src="//embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      mp4: 'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
                      player:
                        'https://embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                      thumbnail:
                        'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                    },
                    description: 'An amazing video explaining string theory',
                    metadata: [
                      { key: 'Author', value: 'John Doe' },
                      { key: 'Format', value: 'Tutorial' },
                    ],
                    mp4Support: true,
                    panoramic: false,
                    playerId: 'pl45KFKdlddgk654dspkze',
                    public: false,
                    publishedAt: '2019-12-16T08:25:51+00:00',
                    source: { uri: '/videos/vi4k0jvEUuaTdRAEjQ4Jfrgz/source' },
                    tags: ['maths', 'string theory', 'video'],
                    title: 'Maths video',
                    updateddAt: '2019-12-16T08:48:49+00:00',
                    videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Show a video',
      tags: ['Videos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId',
    describeRoute({
      description:
        'If you do not need a video any longer, you can send a request to delete it. All you need is the videoId. Tutorials using [video deletion](https://api.video/blog/endpoints/video-delete).',
      operationId: 'DELETE-video',
      responses: {
        '204': { description: 'No Content' },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Delete a video',
      tags: ['Videos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId',
    describeRoute({
      description:
        'Use this endpoint to update the parameters associated with your video. The video you are updating is determined by the video ID you provide in the path. For each parameter you want to update, include the update in the request body. NOTE: If you are updating an array, you must provide the entire array as what you provide here overwrites what is in the system rather than appending to it. Tutorials using [video update](https://api.video/blog/endpoints/video-update).',
      operationId: 'PATCH-video',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                      iframe:
                        '<iframe src="//embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      mp4: 'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
                      player:
                        'https://embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                      thumbnail:
                        'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                    },
                    description: 'An amazing video explaining the string theory',
                    metadata: [
                      { key: 'Author', value: 'John Doe' },
                      { key: 'Format', value: 'Tutorial' },
                    ],
                    mp4Support: true,
                    panoramic: false,
                    playerId: 'pl45KFKdlddgk654dspkze',
                    public: false,
                    publishedAt: '2019-12-16T08:25:51+00:00',
                    source: { uri: '/videos/vi4k0jvEUuaTdRAEjQ4Jfrgz/source' },
                    tags: ['maths', 'string theory', 'video'],
                    title: 'Maths video',
                    updatedAt: '2019-12-16T08:48:49+00:00',
                    videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'scheduledAt',
                    problems: [
                      {
                        name: 'scheduledAt',
                        title: 'This attribute must be a ISO-8601 date.',
                        type: 'https://docs.api.video/docs/attributeinvalid',
                      },
                      {
                        name: 'tags',
                        title: 'This attribute must be an array.',
                        type: 'https://docs.api.video/docs/attributeinvalid',
                      },
                      {
                        name: 'metadata',
                        title: 'This attribute must be an array.',
                        type: 'https://docs.api.video/docs/attributeinvalid',
                      },
                    ],
                    status: 400,
                    title: 'This attribute must be a ISO-8601 date.',
                    type: 'https://docs.api.video/docs/attributeinvalid',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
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
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update a video',
      tags: ['Videos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VideoUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions',
    describeRoute({
      description: 'Retrieve a list of available captions for the videoId you provide.',
      operationId: 'GET_videos-videoId-captions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        default: false,
                        src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt',
                        srclang: 'en',
                        uri: '/videos/vi3N6cDinStg3oBbN79GklWS/captions/en',
                      },
                      {
                        default: false,
                        src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/fr.vtt',
                        srclang: 'fr',
                        uri: '/videos/vi3N6cDinStg3oBbN79GklWS/captions/fr',
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 2,
                      itemsTotal: 2,
                      links: [
                        {
                          rel: 'self',
                          uri: '/videos/vi3N6cDinStg3oBbN79GklWS/captions?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'first',
                          uri: '/videos/vi3N6cDinStg3oBbN79GklWS/captions?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'last',
                          uri: '/videos/vi3N6cDinStg3oBbN79GklWS/captions?currentPage=1&pageSize=25',
                        },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CaptionsListResponseSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List video captions',
      tags: ['Captions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions/:language',
    describeRoute({
      description:
        'Display a caption for a video in a specific language. If the language is available, the caption is returned. Otherwise, you will get a response indicating the caption was not found.\nTutorials that use the [captions endpoint](https://api.video/blog/endpoints/captions).',
      operationId: 'GET_videos-videoId-captions-language',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: false,
                    src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt',
                    srclang: 'en',
                    uri: '/videos/vi3N6cDinStg3oBbN79GklWS/captions/en',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SubtitleSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Show a caption',
      tags: ['Captions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/captions/:language',
    describeRoute({
      description:
        'Upload a VTT file to add captions to your video.\n Read our [captioning tutorial](https://api.video/blog/tutorials/adding-captions) for more details.',
      operationId: 'POST_videos-videoId-captions-language',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: false,
                    src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt',
                    srclang: 'en',
                    uri: '/videos/vi3N6cDinStg3oBbN79GklWS/captions/en',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SubtitleSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Upload a caption',
      tags: ['Captions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    validator('form', Schema.toStandardSchemaV1(CaptionsUploadPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/captions/:language',
    describeRoute({
      description:
        'Delete a caption in a specific language by providing the video ID for the video you want to delete the caption from and the language the caption is in.',
      operationId: 'DELETE_videos-videoId-captions-language',
      responses: {
        '204': { description: 'No Content' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Delete a caption',
      tags: ['Captions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/captions/:language',
    describeRoute({
      description: 'To have the captions on automatically, use this PATCH to set default: true.',
      operationId: 'PATCH_videos-videoId-captions-language',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    default: true,
                    src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt',
                    srclang: 'en',
                    uri: '/videos/vi3N6cDinStg3oBbN79GklWS/captions/en',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(SubtitleSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'string (required)',
                    problems: [null],
                    status: 'integer (required)',
                    title: 'string (required)',
                    type: 'string (required)',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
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
                    name: 'irure mollit aute',
                    status: 85925135,
                    title: 'sunt do fugiat tempor',
                    type: 'Lorem sit culpa non',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Update caption',
      tags: ['Captions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CaptionsUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters',
    describeRoute({
      description: 'Retrieve a list of all chapters for a specified video.',
      operationId: 'GET_videos-videoId-chapters',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        language: 'fr',
                        src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/fr.vtt',
                        uri: '/videos/vi3N6cDinStg3oBbN79GklWS/chapters/fr',
                      },
                      {
                        language: 'en',
                        src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/en.vtt',
                        uri: '/videos/vi3N6cDinStg3oBbN79GklWS/chapters/en',
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 2,
                      itemsTotal: 2,
                      links: [
                        {
                          rel: 'self',
                          uri: '/videos/vi3N6cDinStg3oBbN79GklWS/chapters?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'first',
                          uri: '/videos/vi3N6cDinStg3oBbN79GklWS/chapters?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'last',
                          uri: '/videos/vi3N6cDinStg3oBbN79GklWS/chapters?currentPage=1&pageSize=25',
                        },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ChaptersListResponseSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List video chapters',
      tags: ['Chapters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters/:language',
    describeRoute({
      description:
        'Chapters help your viewers find the sections of the video they are most interested in viewing. Tutorials that use the [chapters endpoint](https://api.video/blog/endpoints/chapters).',
      operationId: 'GET_videos-videoId-chapters-language',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    language: 'fr',
                    src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/fr.vtt',
                    uri: '/videos/vi3N6cDinStg3oBbN79GklWS/chapters/fr',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ChapterSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Show a chapter',
      tags: ['Chapters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/chapters/:language',
    describeRoute({
      description:
        'Chapters help break the video into sections. Read our [tutorial](https://api.video/blog/tutorials/adding-chapters-to-your-videos) for more details.',
      operationId: 'POST_videos-videoId-chapters-language',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    language: 'fr',
                    src: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/fr.vtt',
                    uri: '/videos/vi3N6cDinStg3oBbN79GklWS/chapters/fr',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ChapterSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Upload a chapter',
      tags: ['Chapters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    validator('form', Schema.toStandardSchemaV1(ChaptersUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/chapters/:language',
    describeRoute({
      operationId: 'DELETE_videos-videoId-chapters-language',
      responses: {
        '204': { description: 'No Content' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Delete a chapter',
      tags: ['Chapters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/source',
    describeRoute({
      description:
        "To upload a video to the videoId you created. Replace {videoId} with the id you'd like to use, {access_token} with your token, and /path/to/video.mp4 with the path to the video you'd like to upload. You can only upload your video to the videoId once.\n```bash\ncurl https://ws.api.video/videos/{videoId}/source \\\n  -H 'Authorization: Bearer {access_token}' \\\n  -F file=@/path/to/video.mp4\n\n  ```\nTutorials using [video upload](https://api.video/blog/endpoints/video-upload).",
      operationId: 'POST_videos-videoId-source',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                      iframe:
                        '<iframe src="//embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      mp4: 'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
                      player:
                        'https://embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                      thumbnail:
                        'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                    },
                    description: 'An amazing video explaining the string theory.',
                    metadata: [
                      { key: 'Author', value: 'John Doe' },
                      { key: 'Format', value: 'Tutorial' },
                    ],
                    mp4Support: true,
                    panoramic: false,
                    playerId: 'pl45KFKdlddgk654dspkze',
                    public: false,
                    publishedAt: '4665-07-14T23:36:18.598Z',
                    source: { uri: '/videos/vi4k0jvEUuaTdRAEjQ4Jfrgz/source' },
                    tags: ['maths', 'string theory', 'video'],
                    title: 'Maths video',
                    videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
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
                    problems: [
                      {
                        name: 'file',
                        title: 'The source of the video is already uploaded.',
                        type: 'https://docs.api.video/docs/filealreadyuploaded',
                      },
                      {
                        name: 'video',
                        title: 'The video xxxx has already been uploaded.',
                        type: 'https://docs.api.video/docs/filealreadyuploaded',
                      },
                      {
                        name: 'file',
                        title: 'There is no uploaded file in the request.',
                        type: 'https://docs.api.video/docs/filemissing',
                      },
                      {
                        name: 'file',
                        title: 'There is more than one uploaded file in the request.',
                        type: 'https://docs.api.video/docs/multiplefilesuploaded',
                      },
                    ],
                    status: 400,
                    title: 'The source of the video is already uploaded.',
                    type: 'https://docs.api.video/docs/filealreadyuploaded',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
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
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Upload a video',
      tags: ['Videos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-range': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)),
          ),
        }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(VideoUploadPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/status',
    describeRoute({
      description:
        'This API provides upload status & encoding status to determine when the video is uploaded or ready to playback. Once encoding is completed, the response also lists the available stream qualities. Tutorials using [video status](https://api.video/blog/endpoints/video-status).',
      operationId: 'GET-video-status',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    encoding: {
                      metadata: {
                        aspectRatio: '16/9',
                        audioCodec: 'aac',
                        bitrate: 411.218,
                        duration: 4176,
                        framerate: 24,
                        height: 240,
                        samplerate: 48000,
                        videoCodec: 'h264',
                        width: 424,
                      },
                      playable: true,
                      qualities: [
                        { quality: '360p', status: 'encoded' },
                        { quality: '480p', status: 'encoded' },
                        { quality: '720p', status: 'encoded' },
                        { quality: '1080p', status: 'encoding' },
                        { quality: '2160p', status: 'waiting' },
                      ],
                    },
                    ingest: {
                      filesize: 273579401,
                      receivedBytes: [
                        { from: 0, to: 134217727, total: 273579401 },
                        { from: 134217728, to: 268435455, total: 273579401 },
                        { from: 268435456, to: 273579400, total: 273579401 },
                      ],
                      status: 'uploaded',
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideostatusSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Show video status',
      tags: ['Videos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/thumbnail',
    describeRoute({
      description:
        'The thumbnail is the poster that appears in the player window before video playback begins.\nThis endpoint allows you to upload an image for the thumbnail.\nTo select a still frame from the video using a time stamp, use [Pick a Thumbnail](https://docs.api.video/reference#patch_videos-videoid-thumbnail) to pick a time in the video. \nNote: There may be a short delay before the new thumbnail is delivered to our CDN.\nTutorials using [Thumbnail upload](https://api.video/blog/endpoints/videos-upload-a-thumbnail).',
      operationId: 'POST_videos-videoId-thumbnail',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                      iframe:
                        '<iframe src="//embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      mp4: 'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
                      player:
                        'https://embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                      thumbnail:
                        'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                    },
                    description: 'An amazing video explaining the string theory',
                    metadata: [
                      { key: 'Author', value: 'John Doe' },
                      { key: 'Format', value: 'Tutorial' },
                    ],
                    mp4Support: true,
                    panoramic: false,
                    playerId: 'pl45KFKdlddgk654dspkze',
                    public: false,
                    publishedAt: '2020-07-14T23:36:18.598Z',
                    scheduledAt: '2020-03-03T12:52:03.085Z',
                    source: { uri: '/videos/vi4k0jvEUuaTdRAEjQ4Jfrgz/source' },
                    tags: ['maths', 'string theory', 'video'],
                    title: 'Maths video',
                    videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'Success',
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
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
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
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Upload a thumbnail',
      tags: ['Videos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    validator('form', Schema.toStandardSchemaV1(VideoThumbnailUploadPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/thumbnail',
    describeRoute({
      description:
        "Pick a thumbnail from the given time code. If you'd like to upload an image for your thumbnail, use the [Upload a Thumbnail](https://docs.api.video/reference#post_videos-videoid-thumbnail) endpoint. There may be a short delay for the thumbnail to update.\nTutorials using [Thumbnail picking](https://api.video/blog/endpoints/video-pick-a-thumbnail).",
      operationId: 'PATCH_videos-videoId-thumbnail',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    assets: {
                      hls: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/hls/manifest.m3u8',
                      iframe:
                        '<iframe src="//embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
                      mp4: 'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
                      player:
                        'https://embed.api.video/vi4k0jvEUuaTdRAEjQ4Jfrgz?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
                      thumbnail:
                        'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
                    },
                    description: 'An amazing video explaining string theory',
                    metadata: [
                      { key: 'Author', value: 'John Doe' },
                      { key: 'Format', value: 'Tutorial' },
                    ],
                    mp4Support: true,
                    panoramic: false,
                    playerId: 'pl45KFKdlddgk654dspkze',
                    public: false,
                    publishedAt: '4665-07-14T23:36:18.598Z',
                    source: { uri: '/videos/vi4k0jvEUuaTdRAEjQ4Jfrgz/source' },
                    tags: ['maths', 'string theory', 'video'],
                    title: 'Maths video',
                    videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Pick a thumbnail',
      tags: ['Videos'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VideoThumbnailPickPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
