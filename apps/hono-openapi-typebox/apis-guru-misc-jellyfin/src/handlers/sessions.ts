import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const sessionsHandler = new Hono()
  .get(
    '/Sessions',
    describeRoute({
      operationId: 'GetSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SessionInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(SessionInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(SessionInfoSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          controllableByUserId: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description: 'Filter by sessions that a given user is allowed to remote control.',
              }),
              Type.Null(),
            ]),
          ),
          deviceId: Type.Optional(
            Type.Union([Type.String({ description: 'Filter by device Id.' }), Type.Null()]),
          ),
          activeWithinSeconds: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Type.Union([Type.String({ description: 'The session id.' }), Type.Null()]),
          ),
          playableMediaTypes: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
              }),
              Type.Null(),
            ]),
          ),
          supportedCommands: Type.Optional(
            Type.Union([
              Type.Array(GeneralCommandTypeSchema, {
                description: 'A list of supported remote control commands, comma delimited.',
              }),
              Type.Null(),
            ]),
          ),
          supportsMediaControl: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          supportsSync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          supportsPersistentIdentifier: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Type.Union([Type.String({ description: 'The session id.' }), Type.Null()]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ClientCapabilitiesDtoSchema)),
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
    validator('json', toStandardSchemaV1(PlaybackStartInfoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          playSessionId: Type.Optional(
            Type.Union([Type.String({ description: 'Playback session id.' }), Type.Null()]),
          ),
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
    validator('json', toStandardSchemaV1(PlaybackProgressInfoSchema)),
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
    validator('json', toStandardSchemaV1(PlaybackStopInfoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.Optional(
            Type.Union([Type.String({ description: 'The session id.' }), Type.Null()]),
          ),
          itemId: Type.String({ description: 'The item id.' }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ sessionId: Type.String({ description: 'The session id.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(GeneralCommandSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({ description: 'The session id.' }),
          command: GeneralCommandTypeSchema,
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ sessionId: Type.String({ description: 'The session id.' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({ description: 'The message test.' }),
          header: Type.Optional(
            Type.Union([Type.String({ description: 'The message header.' }), Type.Null()]),
          ),
          timeoutMs: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ sessionId: Type.String({ description: 'The session id.' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          playCommand: PlayCommandSchema,
          itemIds: Type.Array(Type.String({ format: 'uuid' }), {
            description: 'The ids of the items to play, comma delimited.',
          }),
          startPositionTicks: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({ description: 'The session id.' }),
          command: PlaystateCommandSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          seekPositionTicks: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          controllingUserId: Type.Optional(
            Type.Union([
              Type.String({ description: 'The optional controlling user id.' }),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({ description: 'The session id.' }),
          command: GeneralCommandTypeSchema,
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({ description: 'The session id.' }),
          userId: Type.String({ format: 'uuid', description: 'The user id.' }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({ description: 'The session id.' }),
          userId: Type.String({ format: 'uuid', description: 'The user id.' }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ sessionId: Type.String({ description: 'The session Id.' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          itemType: Type.String({ description: 'The type of item to browse to.' }),
          itemId: Type.String({ description: 'The Id of the item.' }),
          itemName: Type.String({ description: 'The name of the item.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
