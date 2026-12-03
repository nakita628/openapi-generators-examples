import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ClientCapabilitiesDtoSchema,
  GeneralCommandSchema,
  GeneralCommandTypeSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/Sessions',
    sValidator(
      'query',
      type({
        'controllableByUserId?': type('string.uuid | null').describe(
          'Filter by sessions that a given user is allowed to remote control.',
        ),
        'deviceId?': type('string | null').describe('Filter by device Id.'),
        'activeWithinSeconds?': type('unknown').pipe(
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
            .describe('Optional. Filter by sessions that were active in the last n seconds.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    sValidator(
      'query',
      type({
        'id?': type('string | null').describe('The session id.'),
        'playableMediaTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe(
              'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
            ),
        ),
        'supportedCommands?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(GeneralCommandTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('A list of supported remote control commands, comma delimited.'),
        ),
        'supportsMediaControl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determines whether media can be played remotely..'),
        'supportsSync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determines whether sync is supported.'),
        'supportsPersistentIdentifier?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determines whether the device supports a unique identifier.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities/Full',
    sValidator('query', type({ 'id?': type('string | null').describe('The session id.') })),
    sValidator('json', ClientCapabilitiesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Logout', (c) => { throw new Error('Not implemented') })
  .post('/Sessions/Playing', sValidator('json', PlaybackStartInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Playing/Ping',
    sValidator(
      'query',
      type({ 'playSessionId?': type('string | null').describe('Playback session id.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Playing/Progress', sValidator('json', PlaybackProgressInfoSchema), (c) => { throw new Error('Not implemented') })
  .post('/Sessions/Playing/Stopped', sValidator('json', PlaybackStopInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    sValidator(
      'query',
      type({
        'sessionId?': type('string | null').describe('The session id.'),
        itemId: type('string').describe('The item id.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    sValidator('param', type({ sessionId: type('string').describe('The session id.') })),
    sValidator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    sValidator(
      'param',
      type({
        sessionId: type('string').describe('The session id.'),
        command: GeneralCommandTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    sValidator('param', type({ sessionId: type('string').describe('The session id.') })),
    sValidator(
      'query',
      type({
        text: type('string').describe('The message test.'),
        'header?': type('string | null').describe('The message header.'),
        'timeoutMs?': type('unknown').pipe(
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
            .describe(
              'The message timeout. If omitted the user will have to confirm viewing the message.',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    sValidator('param', type({ sessionId: type('string').describe('The session id.') })),
    sValidator(
      'query',
      type({
        playCommand: PlayCommandSchema,
        itemIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('The ids of the items to play, comma delimited.'),
        'startPositionTicks?': type('unknown').pipe(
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
            .describe('The starting position of the first item.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing/:command',
    sValidator(
      'param',
      type({
        sessionId: type('string').describe('The session id.'),
        command: PlaystateCommandSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'seekPositionTicks?': type('unknown').pipe(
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
            .describe('The optional position ticks.'),
        ),
        'controllingUserId?': type('string | null').describe('The optional controlling user id.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    sValidator(
      'param',
      type({
        sessionId: type('string').describe('The session id.'),
        command: GeneralCommandTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      type({
        sessionId: type('string').describe('The session id.'),
        userId: type('string.uuid').describe('The user id.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      type({
        sessionId: type('string').describe('The session id.'),
        userId: type('string.uuid').describe('The user id.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    sValidator('param', type({ sessionId: type('string').describe('The session Id.') })),
    sValidator(
      'query',
      type({
        itemType: type('string').describe('The type of item to browse to.'),
        itemId: type('string').describe('The Id of the item.'),
        itemName: type('string').describe('The name of the item.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
