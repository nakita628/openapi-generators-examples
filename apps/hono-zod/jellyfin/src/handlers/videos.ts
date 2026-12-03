import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EncodingContextSchema,
  SubtitleDeliveryMethodSchema,
  UploadSubtitleDtoSchema,
} from '../components'

export const videosHandler = new Hono()
  .get(
    '/Videos/:itemId/:mediaSourceId/Subtitles/:index/subtitles.m3u8',
    sValidator(
      'param',
      z.object({
        itemId: z.uuid(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        mediaSourceId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        segmentLength: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Videos/:itemId/Subtitles',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('json', UploadSubtitleDtoSchema.meta({ description: 'Upload subtitles dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Videos/:itemId/Subtitles/:index',
    sValidator(
      'param',
      z.object({
        itemId: z.uuid(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:routeItemId/:routeMediaSourceId/Subtitles/:routeIndex/:routeStartPositionTicks/Stream.:routeFormat',
    sValidator(
      'param',
      z.object({
        routeItemId: z.uuid(),
        routeMediaSourceId: z.string(),
        routeIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        routeStartPositionTicks: z.coerce.bigint().pipe(z.int64()),
        routeFormat: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemId: z.uuid().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        format: z.string().exactOptional(),
        endPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        copyTimestamps: z.stringbool().default(false).exactOptional(),
        addVttTimeMap: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:routeItemId/:routeMediaSourceId/Subtitles/:routeIndex/Stream.:routeFormat',
    sValidator(
      'param',
      z.object({
        routeItemId: z.uuid(),
        routeMediaSourceId: z.string(),
        routeIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        routeFormat: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        itemId: z.uuid().exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        endPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        copyTimestamps: z.stringbool().default(false).exactOptional(),
        addVttTimeMap: z.stringbool().default(false).exactOptional(),
        startPositionTicks: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/Trickplay/:width/:index.jpg',
    sValidator(
      'param',
      z.object({
        itemId: z.uuid(),
        width: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ mediaSourceId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/Trickplay/:width/tiles.m3u8',
    sValidator(
      'param',
      z.object({
        itemId: z.uuid(),
        width: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ mediaSourceId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:videoId/:mediaSourceId/Attachments/:index',
    sValidator(
      'param',
      z.object({
        videoId: z.uuid(),
        mediaSourceId: z.string(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/AdditionalParts',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Videos/:itemId/AlternateSources',
    sValidator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/stream',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        container: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        static: z.stringbool().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        copyTimestamps: z.stringbool().exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requireAvc: z.stringbool().exactOptional(),
        deInterlace: z.stringbool().exactOptional(),
        requireNonAnamorphic: z.stringbool().exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.stringbool().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z.record(z.string(), z.string().nullable()).exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Videos/:itemId/stream',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        container: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        static: z.stringbool().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        copyTimestamps: z.stringbool().exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requireAvc: z.stringbool().exactOptional(),
        deInterlace: z.stringbool().exactOptional(),
        requireNonAnamorphic: z.stringbool().exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.stringbool().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z.record(z.string(), z.string().nullable()).exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Videos/:itemId/stream.:container',
    sValidator(
      'param',
      z.object({ itemId: z.uuid(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
    ),
    sValidator(
      'query',
      z.object({
        static: z.stringbool().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        copyTimestamps: z.stringbool().exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requireAvc: z.stringbool().exactOptional(),
        deInterlace: z.stringbool().exactOptional(),
        requireNonAnamorphic: z.stringbool().exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.stringbool().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z.record(z.string(), z.string().nullable()).exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Videos/:itemId/stream.:container',
    sValidator(
      'param',
      z.object({ itemId: z.uuid(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
    ),
    sValidator(
      'query',
      z.object({
        static: z.stringbool().exactOptional(),
        params: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        deviceProfileId: z.string().exactOptional(),
        playSessionId: z.string().exactOptional(),
        segmentContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        segmentLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minSegments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        enableAutoStreamCopy: z.stringbool().exactOptional(),
        allowVideoStreamCopy: z.stringbool().exactOptional(),
        allowAudioStreamCopy: z.stringbool().exactOptional(),
        audioSampleRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        audioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        profile: z.string().exactOptional(),
        level: z
          .string()
          .regex(/-?[0-9]+(?:\.[0-9]+)?/)
          .exactOptional(),
        framerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxFramerate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        copyTimestamps: z.stringbool().exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoBitRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleMethod: SubtitleDeliveryMethodSchema.exactOptional(),
        maxRefFrames: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxVideoBitDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requireAvc: z.stringbool().exactOptional(),
        deInterlace: z.stringbool().exactOptional(),
        requireNonAnamorphic: z.stringbool().exactOptional(),
        transcodingMaxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cpuCoreLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        liveStreamId: z.string().exactOptional(),
        enableMpegtsM2TsMode: z.stringbool().exactOptional(),
        videoCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        subtitleCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodeReasons: z.string().exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        videoStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        context: EncodingContextSchema.exactOptional(),
        streamOptions: z.record(z.string(), z.string().nullable()).exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Videos/MergeVersions',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
