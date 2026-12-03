import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ liveStreamId: type('string').describe('The livestream id.') })),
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
      type({
        'openToken?': type('string | null').describe('The open token.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'maxStreamingBitrate?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum streaming bitrate.'),
        ),
        'startTimeTicks?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('The start time in ticks.'),
        ),
        'audioStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The audio stream index.'),
        ),
        'subtitleStreamIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The subtitle stream index.'),
        ),
        'maxAudioChannels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The maximum number of audio channels.'),
        ),
        'itemId?': type('string.uuid | null').describe('The item id.'),
        'enableDirectPlay?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable direct play. Default: true.'),
        ),
        'enableDirectStream?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable direct stream. Default: true.'),
        ),
      }),
    ),
    validator('json', OpenLiveStreamDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
