import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { LiveStreamResponseSchema, OpenLiveStreamDtoSchema } from '../components'

export const liveStreamsHandler = new Hono()
  .post(
    '/LiveStreams/Close',
    describeRoute({
      tags: ['MediaInfo'],
      summary: 'Closes a media source.',
      operationId: 'CloseLiveStream',
      responses: {
        '204': { description: 'Livestream closed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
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
    validator('query', z.object({ liveStreamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveStreams/Open',
    describeRoute({
      tags: ['MediaInfo'],
      summary: 'Opens a media source.',
      operationId: 'OpenLiveStream',
      responses: {
        '200': {
          description: 'Media source opened.',
          content: {
            'application/json': { schema: resolver(LiveStreamResponseSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(LiveStreamResponseSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(LiveStreamResponseSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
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
    validator(
      'query',
      z.object({
        openToken: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        playSessionId: z.string().exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        audioStreamIndex: z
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
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        itemId: z.uuid().exactOptional(),
        enableDirectPlay: z.stringbool().exactOptional(),
        enableDirectStream: z.stringbool().exactOptional(),
        alwaysBurnInSubtitleWhenTranscoding: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', OpenLiveStreamDtoSchema.meta({ description: 'Open live stream dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
