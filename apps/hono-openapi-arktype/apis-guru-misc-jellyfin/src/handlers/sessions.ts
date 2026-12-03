import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
  SessionInfoSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/Sessions',
    describeRoute({
      operationId: 'GetSessions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SessionInfoSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(SessionInfoSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(SessionInfoSchema).array()),
            },
          },
          description: 'List of sessions returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a list of sessions.',
      tags: ['Session'],
    }),
    validator(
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
    describeRoute({
      operationId: 'PostCapabilities',
      responses: {
        '204': { description: 'Capabilities posted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates capabilities for a device.',
      tags: ['Session'],
    }),
    validator(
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
    describeRoute({
      operationId: 'PostFullCapabilities',
      responses: {
        '204': { description: 'Capabilities updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates capabilities for a device.',
      tags: ['Session'],
    }),
    validator('query', type({ 'id?': type('string | null').describe('The session id.') })),
    validator('json', ClientCapabilitiesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Logout',
    describeRoute({
      operationId: 'ReportSessionEnded',
      responses: {
        '204': { description: 'Session end reported to server.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that a session has ended.',
      tags: ['Session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing',
    describeRoute({
      operationId: 'ReportPlaybackStart',
      responses: {
        '204': { description: 'Playback start recorded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports playback has started within a session.',
      tags: ['Playstate'],
    }),
    validator('json', PlaybackStartInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Ping',
    describeRoute({
      operationId: 'PingPlaybackSession',
      responses: {
        '204': { description: 'Playback session pinged.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Pings a playback session.',
      tags: ['Playstate'],
    }),
    validator(
      'query',
      type({ 'playSessionId?': type('string | null').describe('Playback session id.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Progress',
    describeRoute({
      operationId: 'ReportPlaybackProgress',
      responses: {
        '204': { description: 'Playback progress recorded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports playback progress within a session.',
      tags: ['Playstate'],
    }),
    validator('json', PlaybackProgressInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Stopped',
    describeRoute({
      operationId: 'ReportPlaybackStopped',
      responses: {
        '204': { description: 'Playback stop recorded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports playback has stopped within a session.',
      tags: ['Playstate'],
    }),
    validator('json', PlaybackStopInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Viewing',
    describeRoute({
      operationId: 'ReportViewing',
      responses: {
        '204': { description: 'Session reported to server.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that a session is viewing an item.',
      tags: ['Session'],
    }),
    validator(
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
    describeRoute({
      operationId: 'SendFullGeneralCommand',
      responses: {
        '204': { description: 'Full general command sent to session.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Issues a full general command to a client.',
      tags: ['Session'],
    }),
    validator('param', type({ sessionId: type('string').describe('The session id.') })),
    validator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    describeRoute({
      operationId: 'SendGeneralCommand',
      responses: {
        '204': { description: 'General command sent to session.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Issues a general command to a client.',
      tags: ['Session'],
    }),
    validator(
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
    describeRoute({
      operationId: 'SendMessageCommand',
      responses: {
        '204': { description: 'Message sent.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Issues a command to a client to display a message to the user.',
      tags: ['Session'],
    }),
    validator('param', type({ sessionId: type('string').describe('The session id.') })),
    validator(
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
    describeRoute({
      operationId: 'Play',
      responses: {
        '204': { description: 'Instruction sent to session.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Instructs a session to play an item.',
      tags: ['Session'],
    }),
    validator('param', type({ sessionId: type('string').describe('The session id.') })),
    validator(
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
    describeRoute({
      operationId: 'SendPlaystateCommand',
      responses: {
        '204': { description: 'Playstate command sent to session.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Issues a playstate command to a client.',
      tags: ['Session'],
    }),
    validator(
      'param',
      type({
        sessionId: type('string').describe('The session id.'),
        command: PlaystateCommandSchema,
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'SendSystemCommand',
      responses: {
        '204': { description: 'System command sent to session.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Issues a system command to a client.',
      tags: ['Session'],
    }),
    validator(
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
    describeRoute({
      operationId: 'AddUserToSession',
      responses: {
        '204': { description: 'User added to session.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Adds an additional user to a session.',
      tags: ['Session'],
    }),
    validator(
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
    describeRoute({
      operationId: 'RemoveUserFromSession',
      responses: {
        '204': { description: 'User removed from session.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Removes an additional user from a session.',
      tags: ['Session'],
    }),
    validator(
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
    describeRoute({
      operationId: 'DisplayContent',
      responses: {
        '204': { description: 'Instruction sent to session.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Instructs a session to browse to an item or view.',
      tags: ['Session'],
    }),
    validator('param', type({ sessionId: type('string').describe('The session Id.') })),
    validator(
      'query',
      type({
        itemType: type('string').describe('The type of item to browse to.'),
        itemId: type('string').describe('The Id of the item.'),
        itemName: type('string').describe('The name of the item.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
