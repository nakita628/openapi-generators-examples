import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  EncodingContextSchema,
  ProblemDetailsSchema,
  SubtitleDeliveryMethodSchema,
  UploadSubtitleDtoSchema,
} from '../components'

export const videosHandler = new Hono()
  .delete(
    '/Videos/ActiveEncodings',
    describeRoute({
      operationId: 'StopEncodingProcess',
      responses: {
        '204': { description: 'Encoding stopped successfully.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Stops an active encoding.',
      tags: ['HlsSegment'],
    }),
    validator(
      'query',
      z.object({
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Videos/MergeVersions',
    describeRoute({
      operationId: 'MergeVersions',
      responses: {
        '204': { description: 'Videos merged.' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Supply at least 2 video ids.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Merges videos into a single record.',
      tags: ['Videos'],
    }),
    validator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'Item id list. This allows multiple, comma delimited.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/AdditionalParts',
    describeRoute({
      operationId: 'GetAdditionalPart',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Additional parts returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets additional parts for a video.',
      tags: ['Videos'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Videos/:itemId/AlternateSources',
    describeRoute({
      operationId: 'DeleteAlternateSources',
      responses: {
        '204': { description: 'Alternate sources deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Video not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Removes alternate video sources.',
      tags: ['Videos'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Videos/:itemId/Subtitles',
    describeRoute({
      operationId: 'UploadSubtitle',
      responses: { '204': { description: 'Subtitle uploaded.' } },
      summary: 'Upload an external subtitle file.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      z.object({ itemId: z.uuid().meta({ description: 'The item the subtitle belongs to.' }) }),
    ),
    validator('json', UploadSubtitleDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Videos/:itemId/Subtitles/:index',
    describeRoute({
      operationId: 'DeleteSubtitle',
      responses: {
        '204': { description: 'Subtitle deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes an external subtitle file.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The index of the subtitle file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/hls/:playlistId/stream.m3u8',
    describeRoute({
      operationId: 'GetHlsPlaylistLegacy',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Hls video playlist returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a hls video playlist.',
      tags: ['HlsSegment'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.string().meta({ description: 'The video id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/hls/:playlistId/:segmentId.:segmentContainer',
    describeRoute({
      operationId: 'GetHlsVideoSegmentLegacy',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(z.file()) } },
          description: 'Hls video segment returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Hls segment not found.',
        },
      },
      summary: 'Gets a hls video segment.',
      tags: ['HlsSegment'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.string().meta({ description: 'The item id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        segmentId: z.string().meta({ description: 'The segment id.' }),
        segmentContainer: z.string().meta({ description: 'The segment container.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/hls1/:playlistId/:segmentId.:container',
    describeRoute({
      operationId: 'GetHlsVideoSegment',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(z.file()) } },
          description: 'Video stream returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a video stream using HTTP live streaming.',
      tags: ['DynamicHls'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        segmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The segment id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment lenght.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/live.m3u8',
    describeRoute({
      operationId: 'GetLiveHlsStream',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Hls live stream retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a hls live stream.',
      tags: ['VideoHls'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        container: z
          .string()
          .nullable()
          .meta({ description: 'The audio container.' })
          .exactOptional(),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment lenght.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The max width.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The max height.' }),
          )
          .exactOptional(),
        enableSubtitlesInManifest: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable subtitles in the manifest.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/main.m3u8',
    describeRoute({
      operationId: 'GetVariantHlsVideoPlaylist',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Video stream returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a video stream using HTTP live streaming.',
      tags: ['DynamicHls'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/master.m3u8',
    describeRoute({
      operationId: 'GetMasterHlsVideoPlaylist',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Video stream returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a video hls playlist stream.',
      tags: ['DynamicHls'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .meta({ description: 'The media version id, if playing an alternate version.' }),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
        enableAdaptiveBitrateStreaming: z
          .stringbool()
          .default(true)
          .meta({ description: 'Enable adaptive bitrate streaming.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Videos/:itemId/master.m3u8',
    describeRoute({
      operationId: 'HeadMasterHlsVideoPlaylist',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Video stream returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a video hls playlist stream.',
      tags: ['DynamicHls'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .meta({ description: 'The media version id, if playing an alternate version.' }),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
        enableAdaptiveBitrateStreaming: z
          .stringbool()
          .default(true)
          .meta({ description: 'Enable adaptive bitrate streaming.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/stream',
    describeRoute({
      operationId: 'GetVideoStream',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(z.file()) } },
          description: 'Video stream returned.',
        },
      },
      summary: 'Gets a video stream.',
      tags: ['Videos'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        container: z
          .string()
          .nullable()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          })
          .exactOptional(),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Videos/:itemId/stream',
    describeRoute({
      operationId: 'HeadVideoStream',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(z.file()) } },
          description: 'Video stream returned.',
        },
      },
      summary: 'Gets a video stream.',
      tags: ['Videos'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        container: z
          .string()
          .nullable()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          })
          .exactOptional(),
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment length.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamorphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/:mediaSourceId/Subtitles/:index/Stream.:format',
    describeRoute({
      operationId: 'GetSubtitle',
      responses: {
        '200': {
          content: { 'text/*': { schema: resolver(z.file()) } },
          description: 'File returned.',
        },
      },
      summary: 'Gets subtitles in a specified format.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The subtitle stream index.' }),
        format: z.string().meta({ description: 'The format of the returned subtitle.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        endPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'Optional. The end position of the subtitle in ticks.' }),
          )
          .exactOptional(),
        copyTimestamps: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Whether to copy the timestamps.' })
          .exactOptional(),
        addVttTimeMap: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Whether to add a VTT time map.' })
          .exactOptional(),
        startPositionTicks: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Optional. The start position of the subtitle in ticks.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/:mediaSourceId/Subtitles/:index/subtitles.m3u8',
    describeRoute({
      operationId: 'GetSubtitlePlaylist',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Subtitle playlist retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets an HLS subtitle playlist.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The subtitle stream index.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The subtitle segment length.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/:mediaSourceId/Subtitles/:index/:startPositionTicks/Stream.:format',
    describeRoute({
      operationId: 'GetSubtitleWithTicks',
      responses: {
        '200': {
          content: { 'text/*': { schema: resolver(z.file()) } },
          description: 'File returned.',
        },
      },
      summary: 'Gets subtitles in a specified format.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        mediaSourceId: z.string().meta({ description: 'The media source id.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The subtitle stream index.' }),
        startPositionTicks: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Optional. The start position of the subtitle in ticks.' }),
        format: z.string().meta({ description: 'The format of the returned subtitle.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        endPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'Optional. The end position of the subtitle in ticks.' }),
          )
          .exactOptional(),
        copyTimestamps: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Whether to copy the timestamps.' })
          .exactOptional(),
        addVttTimeMap: z
          .stringbool()
          .default(false)
          .meta({ description: 'Optional. Whether to add a VTT time map.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/:stream.:container',
    describeRoute({
      operationId: 'GetVideoStreamByContainer',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(z.file()) } },
          description: 'Video stream returned.',
        },
      },
      summary: 'Gets a video stream.',
      tags: ['Videos'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
        stream: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment lenght.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamporphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Videos/:itemId/:stream.:container',
    describeRoute({
      operationId: 'HeadVideoStreamByContainer',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(z.file()) } },
          description: 'Video stream returned.',
        },
      },
      summary: 'Gets a video stream.',
      tags: ['Videos'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z
          .string()
          .meta({
            description:
              'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
          }),
        stream: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        static: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({ description: 'The streaming parameters.' })
          .exactOptional(),
        tag: z.string().nullable().meta({ description: 'The tag.' }).exactOptional(),
        deviceProfileId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The dlna device profile id to utilize.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        segmentContainer: z
          .string()
          .nullable()
          .meta({ description: 'The segment container.' })
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The segment lenght.' }),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The minimum number of segments.' }),
          )
          .exactOptional(),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The media version id, if playing an alternate version.' })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({
            description:
              'The device id of the client requesting. Used to stop encoding processes when needed.',
          })
          .exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
          })
          .exactOptional(),
        enableAutoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
          )
          .exactOptional(),
        allowVideoStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the video stream url.' }),
          )
          .exactOptional(),
        allowAudioStreamCopy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to allow copying of the audio stream url.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to break on non key frames.' }),
          )
          .exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Specify a specific audio sample rate, e.g. 44100.' }),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio bit depth.' }),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
          )
          .exactOptional(),
        profile: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
          })
          .exactOptional(),
        level: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
          })
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
          )
          .exactOptional(),
        copyTimestamps: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
              }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
              }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional.' }),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum video bit depth.' }),
          )
          .exactOptional(),
        requireAvc: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Whether to require avc.' }),
          )
          .exactOptional(),
        deInterlace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to deinterlace the video.' }),
          )
          .exactOptional(),
        requireNonAnamorphic: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to require a non anamporphic stream.' }),
          )
          .exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit of how many cpu cores to use.' }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        enableMpegtsM2TsMode: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
          )
          .exactOptional(),
        videoCodec: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
          })
          .exactOptional(),
        subtitleCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Specify a subtitle codec to encode to.' })
          .exactOptional(),
        transcodeReasons: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding reason.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .record(z.string(), z.string())
              .nullable()
              .meta({ description: 'Optional. The streaming options.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:videoId/:mediaSourceId/Attachments/:index',
    describeRoute({
      operationId: 'GetAttachment',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
          description: 'Attachment retrieved.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Video or attachment not found.',
        },
      },
      summary: 'Get video attachment.',
      tags: ['VideoAttachments'],
    }),
    validator(
      'param',
      z.object({
        videoId: z.uuid().meta({ description: 'Video ID.' }),
        mediaSourceId: z.string().meta({ description: 'Media Source ID.' }),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Attachment Index.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
