import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { LiveStreamResponseSchema, OpenLiveStreamDtoSchema } from '../components'

export const liveStreamsHandler = new Hono()
  .post(
    '/LiveStreams/Close',
    describeRoute({
      operationId: 'CloseLiveStream',
      responses: {
        '204': { description: 'Livestream closed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Closes a media source.',
      tags: ['MediaInfo'],
    }),
    validator(
      'query',
      z.object({ liveStreamId: z.string().meta({ description: 'The livestream id.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveStreams/Open',
    describeRoute({
      operationId: 'OpenLiveStream',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LiveStreamResponseSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(LiveStreamResponseSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(LiveStreamResponseSchema),
            },
          },
          description: 'Media source opened.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Opens a media source.',
      tags: ['MediaInfo'],
    }),
    validator(
      'query',
      z.object({
        openToken: z.string().nullable().meta({ description: 'The open token.' }).exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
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
              .meta({ description: 'The maximum streaming bitrate.' }),
          )
          .exactOptional(),
        startTimeTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The start time in ticks.' }),
          )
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
              .meta({ description: 'The audio stream index.' }),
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
              .meta({ description: 'The subtitle stream index.' }),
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
              .meta({ description: 'The maximum number of audio channels.' }),
          )
          .exactOptional(),
        itemId: z.uuid().nullable().meta({ description: 'The item id.' }).exactOptional(),
        enableDirectPlay: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable direct play. Default: true.' }),
          )
          .exactOptional(),
        enableDirectStream: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether to enable direct stream. Default: true.' }),
          )
          .exactOptional(),
      }),
    ),
    validator('json', OpenLiveStreamDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
