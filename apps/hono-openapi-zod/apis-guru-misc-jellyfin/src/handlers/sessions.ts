import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(SessionInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(SessionInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(SessionInfoSchema)),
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
      z.object({
        controllableByUserId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Filter by sessions that a given user is allowed to remote control.',
          })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({ description: 'Filter by device Id.' })
          .exactOptional(),
        activeWithinSeconds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. Filter by sessions that were active in the last n seconds.',
              }),
          )
          .exactOptional(),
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
      z.object({
        id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        playableMediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
              }),
          )
          .exactOptional(),
        supportedCommands: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(GeneralCommandTypeSchema),
              )
              .nullable()
              .meta({
                description: 'A list of supported remote control commands, comma delimited.',
              }),
          )
          .exactOptional(),
        supportsMediaControl: z
          .stringbool()
          .default(false)
          .meta({ description: 'Determines whether media can be played remotely..' })
          .exactOptional(),
        supportsSync: z
          .stringbool()
          .default(false)
          .meta({ description: 'Determines whether sync is supported.' })
          .exactOptional(),
        supportsPersistentIdentifier: z
          .stringbool()
          .default(true)
          .meta({ description: 'Determines whether the device supports a unique identifier.' })
          .exactOptional(),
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
      z.object({
        id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
      }),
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
      z.object({
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'Playback session id.' })
          .exactOptional(),
      }),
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
      z.object({
        sessionId: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        itemId: z.string().meta({ description: 'The item id.' }),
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
      z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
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
      z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
    ),
    validator(
      'query',
      z.object({
        text: z.string().meta({ description: 'The message test.' }),
        header: z.string().nullable().meta({ description: 'The message header.' }).exactOptional(),
        timeoutMs: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description:
                  'The message timeout. If omitted the user will have to confirm viewing the message.',
              }),
          )
          .exactOptional(),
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
      z.object({ sessionId: z.string().meta({ description: 'The session id.' }) }),
    ),
    validator(
      'query',
      z.object({
        playCommand: PlayCommandSchema,
        itemIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'The ids of the items to play, comma delimited.' }),
        startPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The starting position of the first item.' }),
          )
          .exactOptional(),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        command: PlaystateCommandSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        seekPositionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'The optional position ticks.' }),
          )
          .exactOptional(),
        controllingUserId: z
          .string()
          .nullable()
          .meta({ description: 'The optional controlling user id.' })
          .exactOptional(),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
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
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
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
      z.object({ sessionId: z.string().meta({ description: 'The session Id.' }) }),
    ),
    validator(
      'query',
      z.object({
        itemType: z.string().meta({ description: 'The type of item to browse to.' }),
        itemId: z.string().meta({ description: 'The Id of the item.' }),
        itemName: z.string().meta({ description: 'The name of the item.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
