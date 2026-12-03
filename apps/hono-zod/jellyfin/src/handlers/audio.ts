import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EncodingContextSchema,
  MediaStreamProtocolSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

export const audioHandler = new Hono()
  .get(
    '/Audio/:itemId/stream',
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
    '/Audio/:itemId/stream',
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
    '/Audio/:itemId/stream.:container',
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
    '/Audio/:itemId/stream.:container',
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
  .get('/Audio/:itemId/Lyrics', sValidator('param', z.object({ itemId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Audio/:itemId/Lyrics',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('query', z.object({ fileName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/Audio/:itemId/Lyrics', sValidator('param', z.object({ itemId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Audio/:itemId/RemoteSearch/Lyrics',
    sValidator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Audio/:itemId/RemoteSearch/Lyrics/:lyricId',
    sValidator('param', z.object({ itemId: z.uuid(), lyricId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Audio/:itemId/universal',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        container: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        transcodingAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxStreamingBitrate: z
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
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        transcodingContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodingProtocol: MediaStreamProtocolSchema.exactOptional(),
        maxAudioSampleRate: z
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
        enableRemoteMedia: z.stringbool().exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
        enableRedirection: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Audio/:itemId/universal',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        container: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        audioCodec: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        transcodingAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxStreamingBitrate: z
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
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        transcodingContainer: z
          .string()
          .regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/)
          .exactOptional(),
        transcodingProtocol: MediaStreamProtocolSchema.exactOptional(),
        maxAudioSampleRate: z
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
        enableRemoteMedia: z.stringbool().exactOptional(),
        enableAudioVbrEncoding: z.stringbool().default(true).exactOptional(),
        enableRedirection: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
