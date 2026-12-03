import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EncodingContextSchema,
  LyricDtoSchema,
  MediaStreamProtocolSchema,
  ProblemDetailsSchema,
  RemoteLyricInfoDtoSchema,
  SubtitleDeliveryMethodSchema,
} from '../components'

export const audioHandler = new Hono()
  .get(
    '/Audio/:itemId/stream',
    describeRoute({
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'GetAudioStream',
      responses: {
        '200': {
          description: 'Audio stream returned.',
          content: { 'audio/*': { schema: resolver(z.file()) } },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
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
    describeRoute({
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'HeadAudioStream',
      responses: {
        '200': {
          description: 'Audio stream returned.',
          content: { 'audio/*': { schema: resolver(z.file()) } },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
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
    describeRoute({
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'GetAudioStreamByContainer',
      responses: {
        '200': {
          description: 'Audio stream returned.',
          content: { 'audio/*': { schema: resolver(z.file()) } },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({ itemId: z.uuid(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
    ),
    validator(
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
    describeRoute({
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'HeadAudioStreamByContainer',
      responses: {
        '200': {
          description: 'Audio stream returned.',
          content: { 'audio/*': { schema: resolver(z.file()) } },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({ itemId: z.uuid(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
    ),
    validator(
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
  .get(
    '/Audio/:itemId/Lyrics',
    describeRoute({
      tags: ['Lyric'],
      summary: "Gets an item's lyrics.",
      operationId: 'GetLyrics',
      responses: {
        '200': {
          description: 'Lyrics returned.',
          content: {
            'application/json': { schema: resolver(LyricDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(LyricDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(LyricDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Something went wrong. No Lyrics will be returned.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Audio/:itemId/Lyrics',
    describeRoute({
      tags: ['Lyric'],
      summary: 'Upload an external lyric file.',
      operationId: 'UploadLyrics',
      responses: {
        '200': {
          description: 'Lyrics uploaded.',
          content: {
            'application/json': { schema: resolver(LyricDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(LyricDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(LyricDtoSchema) },
          },
        },
        '400': {
          description: 'Error processing upload.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator('query', z.object({ fileName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Audio/:itemId/Lyrics',
    describeRoute({
      tags: ['Lyric'],
      summary: 'Deletes an external lyric file.',
      operationId: 'DeleteLyrics',
      responses: {
        '204': { description: 'Lyric deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Audio/:itemId/RemoteSearch/Lyrics',
    describeRoute({
      tags: ['Lyric'],
      summary: 'Search remote lyrics.',
      operationId: 'SearchRemoteLyrics',
      responses: {
        '200': {
          description: 'Lyrics retrieved.',
          content: {
            'application/json': { schema: resolver(z.array(RemoteLyricInfoDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(RemoteLyricInfoDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(RemoteLyricInfoDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Audio/:itemId/RemoteSearch/Lyrics/:lyricId',
    describeRoute({
      tags: ['Lyric'],
      summary: 'Downloads a remote lyric.',
      operationId: 'DownloadRemoteLyrics',
      responses: {
        '200': {
          description: 'Lyric downloaded.',
          content: {
            'application/json': { schema: resolver(LyricDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(LyricDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(LyricDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LyricManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid(), lyricId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Audio/:itemId/universal',
    describeRoute({
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'GetUniversalAudioStream',
      responses: {
        '200': {
          description: 'Audio stream returned.',
          content: { 'audio/*': { schema: resolver(z.file()) } },
        },
        '302': { description: 'Redirected to remote audio stream.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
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
    describeRoute({
      tags: ['Audio'],
      summary: 'Gets an audio stream.',
      operationId: 'HeadUniversalAudioStream',
      responses: {
        '200': {
          description: 'Audio stream returned.',
          content: { 'audio/*': { schema: resolver(z.file()) } },
        },
        '302': { description: 'Redirected to remote audio stream.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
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
