import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(SessionInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(SessionInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(SessionInfoSchema)),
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
      v.partial(
        v.object({
          controllableByUserId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Filter by sessions that a given user is allowed to remote control.'),
          ),
          deviceId: v.pipe(v.nullable(v.string()), v.description('Filter by device Id.')),
          activeWithinSeconds: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. Filter by sessions that were active in the last n seconds.'),
          ),
        }),
      ),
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
      v.object({
        id: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
        playableMediaTypes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
            ),
          ),
        ),
        supportedCommands: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(GeneralCommandTypeSchema),
                ),
              ),
            ),
            v.description('A list of supported remote control commands, comma delimited.'),
          ),
        ),
        supportsMediaControl: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Determines whether media can be played remotely..'),
        ),
        supportsSync: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Determines whether sync is supported.'),
        ),
        supportsPersistentIdentifier: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Determines whether the device supports a unique identifier.'),
        ),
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
    validator(
      'query',
      v.partial(v.object({ id: v.pipe(v.nullable(v.string()), v.description('The session id.')) })),
    ),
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
      v.partial(
        v.object({
          playSessionId: v.pipe(v.nullable(v.string()), v.description('Playback session id.')),
        }),
      ),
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
      v.object({
        sessionId: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
        itemId: v.pipe(v.string(), v.description('The item id.')),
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
    validator(
      'param',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session id.')) }),
    ),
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
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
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
    validator(
      'param',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session id.')) }),
    ),
    validator(
      'query',
      v.object({
        text: v.pipe(v.string(), v.description('The message test.')),
        header: v.optional(v.pipe(v.nullable(v.string()), v.description('The message header.'))),
        timeoutMs: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            v.description(
              'The message timeout. If omitted the user will have to confirm viewing the message.',
            ),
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
    validator(
      'param',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session id.')) }),
    ),
    validator(
      'query',
      v.object({
        playCommand: PlayCommandSchema,
        itemIds: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          v.description('The ids of the items to play, comma delimited.'),
        ),
        startPositionTicks: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            v.description('The starting position of the first item.'),
          ),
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
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        command: PlaystateCommandSchema,
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          seekPositionTicks: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            v.description('The optional position ticks.'),
          ),
          controllingUserId: v.pipe(
            v.nullable(v.string()),
            v.description('The optional controlling user id.'),
          ),
        }),
      ),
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
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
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
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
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
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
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
    validator(
      'param',
      v.object({ sessionId: v.pipe(v.string(), v.description('The session Id.')) }),
    ),
    validator(
      'query',
      v.object({
        itemType: v.pipe(v.string(), v.description('The type of item to browse to.')),
        itemId: v.pipe(v.string(), v.description('The Id of the item.')),
        itemName: v.pipe(v.string(), v.description('The name of the item.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
