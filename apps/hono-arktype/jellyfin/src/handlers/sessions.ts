import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BaseItemKindSchema,
  ClientCapabilitiesDtoSchema,
  GeneralCommandSchema,
  GeneralCommandTypeSchema,
  MediaTypeSchema,
  MessageCommandSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/Sessions/Playing',
    sValidator('json', PlaybackStartInfoSchema.describe('Class PlaybackStartInfo.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Playing/Ping', sValidator('query', type({ playSessionId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Playing/Progress',
    sValidator('json', PlaybackProgressInfoSchema.describe('Class PlaybackProgressInfo.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Stopped',
    sValidator('json', PlaybackStopInfoSchema.describe('Class PlaybackStopInfo.')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Sessions',
    sValidator(
      'query',
      type({
        'controllableByUserId?': 'string.uuid',
        'deviceId?': 'string',
        'activeWithinSeconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    sValidator('param', type({ sessionId: 'string' })),
    sValidator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    sValidator(
      'param',
      type({
        sessionId: 'string',
        command: GeneralCommandTypeSchema.describe(
          'This exists simply to identify a set of known commands.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    sValidator('param', type({ sessionId: 'string' })),
    sValidator(
      'json',
      MessageCommandSchema.describe('A command to display a message on a client.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    sValidator('param', type({ sessionId: 'string' })),
    sValidator(
      'query',
      type({
        playCommand: PlayCommandSchema.describe('Enum PlayCommand.'),
        itemIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'startPositionTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'mediaSourceId?': 'string',
        'audioStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'subtitleStreamIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing/:command',
    sValidator(
      'param',
      type({
        sessionId: 'string',
        command: PlaystateCommandSchema.describe('Enum PlaystateCommand.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'seekPositionTicks?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'controllingUserId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    sValidator(
      'param',
      type({
        sessionId: 'string',
        command: GeneralCommandTypeSchema.describe(
          'This exists simply to identify a set of known commands.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    sValidator('param', type({ sessionId: 'string', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    sValidator('param', type({ sessionId: 'string', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    sValidator('param', type({ sessionId: 'string' })),
    sValidator(
      'query',
      type({
        itemType: BaseItemKindSchema.describe('The base item kind.'),
        itemId: 'string',
        itemName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'playableMediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
        ),
        'supportedCommands?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(GeneralCommandTypeSchema).array(),
        ),
        'supportsMediaControl?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'supportsPersistentIdentifier?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities/Full',
    sValidator('query', type({ 'id?': 'string' })),
    sValidator('json', ClientCapabilitiesDtoSchema.describe('Client capabilities dto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    sValidator('query', type({ 'sessionId?': 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
