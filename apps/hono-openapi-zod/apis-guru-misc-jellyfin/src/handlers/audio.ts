import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EncodingContextSchema, SubtitleDeliveryMethodSchema } from '../components'

export const audioHandler = new Hono()
  .get(
    '/Audio/:itemId/hls/:segmentId/stream.aac',
    describeRoute({
      operationId: 'GetHlsAudioSegmentLegacyAac',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
          description: 'Hls audio segment returned.',
        },
      },
      summary: 'Gets the specified audio segment for an audio item.',
      tags: ['HlsSegment'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.string().meta({ description: 'The item id.' }),
        segmentId: z.string().meta({ description: 'The segment id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Audio/:itemId/hls/:segmentId/stream.mp3',
    describeRoute({
      operationId: 'GetHlsAudioSegmentLegacyMp3',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
          description: 'Hls audio segment returned.',
        },
      },
      summary: 'Gets the specified audio segment for an audio item.',
      tags: ['HlsSegment'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.string().meta({ description: 'The item id.' }),
        segmentId: z.string().meta({ description: 'The segment id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Audio/:itemId/hls1/:playlistId/:segmentId.:container',
    describeRoute({
      operationId: 'GetHlsAudioSegment',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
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
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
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
    '/Audio/:itemId/main.m3u8',
    describeRoute({
      operationId: 'GetVariantHlsAudioPlaylist',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets an audio stream using HTTP live streaming.',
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
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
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
    '/Audio/:itemId/master.m3u8',
    describeRoute({
      operationId: 'GetMasterHlsAudioPlaylist',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets an audio hls playlist stream.',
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
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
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
    '/Audio/:itemId/master.m3u8',
    describeRoute({
      operationId: 'HeadMasterHlsAudioPlaylist',
      responses: {
        '200': {
          content: { 'application/x-mpegURL': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets an audio hls playlist stream.',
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
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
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
    '/Audio/:itemId/stream',
    describeRoute({
      operationId: 'GetAudioStream',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
      },
      summary: 'Gets an audio stream.',
      tags: ['Audio'],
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
    '/Audio/:itemId/stream',
    describeRoute({
      operationId: 'HeadAudioStream',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
      },
      summary: 'Gets an audio stream.',
      tags: ['Audio'],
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
    '/Audio/:itemId/stream.:container',
    describeRoute({
      operationId: 'GetAudioStreamByContainer',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
      },
      summary: 'Gets an audio stream.',
      tags: ['Audio'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z.string().meta({ description: 'The audio container.' }),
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
    '/Audio/:itemId/stream.:container',
    describeRoute({
      operationId: 'HeadAudioStreamByContainer',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
      },
      summary: 'Gets an audio stream.',
      tags: ['Audio'],
    }),
    validator(
      'param',
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        container: z.string().meta({ description: 'The audio container.' }),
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
    '/Audio/:itemId/universal',
    describeRoute({
      operationId: 'GetUniversalAudioStream',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
        '302': { description: 'Redirected to remote audio stream.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets an audio stream.',
      tags: ['UniversalAudio'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        container: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Optional. The audio container.' }),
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
        userId: z.uuid().nullable().meta({ description: 'Optional. The user id.' }).exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The audio codec to transcode to.' })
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
              .meta({ description: 'Optional. The maximum number of audio channels.' }),
          )
          .exactOptional(),
        transcodingAudioChannels: z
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
                description: 'Optional. The number of how many audio channels to transcode to.',
              }),
          )
          .exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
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
        transcodingContainer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The container to transcode to.' })
          .exactOptional(),
        transcodingProtocol: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding protocol.' })
          .exactOptional(),
        maxAudioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio sample rate.' }),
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
        enableRemoteMedia: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable remote media.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .stringbool()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        enableRedirection: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to enable redirection. Defaults to true.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Audio/:itemId/universal',
    describeRoute({
      operationId: 'HeadUniversalAudioStream',
      responses: {
        '200': {
          content: { 'audio/*': { schema: resolver(z.file()) } },
          description: 'Audio stream returned.',
        },
        '302': { description: 'Redirected to remote audio stream.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets an audio stream.',
      tags: ['UniversalAudio'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        container: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Optional. The audio container.' }),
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
        userId: z.uuid().nullable().meta({ description: 'Optional. The user id.' }).exactOptional(),
        audioCodec: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The audio codec to transcode to.' })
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
              .meta({ description: 'Optional. The maximum number of audio channels.' }),
          )
          .exactOptional(),
        transcodingAudioChannels: z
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
                description: 'Optional. The number of how many audio channels to transcode to.',
              }),
          )
          .exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum streaming bitrate.' }),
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
        transcodingContainer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The container to transcode to.' })
          .exactOptional(),
        transcodingProtocol: z
          .string()
          .nullable()
          .meta({ description: 'Optional. The transcoding protocol.' })
          .exactOptional(),
        maxAudioSampleRate: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum audio sample rate.' }),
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
        enableRemoteMedia: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Whether to enable remote media.' }),
          )
          .exactOptional(),
        breakOnNonKeyFrames: z
          .stringbool()
          .meta({ description: 'Optional. Whether to break on non key frames.' })
          .exactOptional(),
        enableRedirection: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to enable redirection. Defaults to true.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
