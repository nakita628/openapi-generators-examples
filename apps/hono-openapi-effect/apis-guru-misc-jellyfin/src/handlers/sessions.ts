import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SessionInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SessionInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SessionInfoSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controllableByUserId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Filter by sessions that a given user is allowed to remote control.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Filter by device Id.' }),
          ),
          activeWithinSeconds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ).annotate({
              description: 'Optional. Filter by sessions that were active in the last n seconds.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The session id.' }),
          ),
          playableMediaTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
              ),
            ).annotate({
              description:
                'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
            }),
          ),
          supportedCommands: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(GeneralCommandTypeSchema)),
                  ),
                ),
              ),
            ).annotate({
              description: 'A list of supported remote control commands, comma delimited.',
            }),
          ),
          supportsMediaControl: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Determines whether media can be played remotely..' }),
          supportsSync: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Determines whether sync is supported.' }),
          supportsPersistentIdentifier: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description: 'Determines whether the device supports a unique identifier.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The session id.' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientCapabilitiesDtoSchema)),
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
    validator('json', Schema.toStandardSchemaV1(PlaybackStartInfoSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Playback session id.' }),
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
    validator('json', Schema.toStandardSchemaV1(PlaybackProgressInfoSchema)),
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
    validator('json', Schema.toStandardSchemaV1(PlaybackStopInfoSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The session id.' }),
          ),
          itemId: Schema.String.annotate({ description: 'The item id.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String.annotate({ description: 'The session id.' }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GeneralCommandSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String.annotate({ description: 'The session id.' }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.annotate({ description: 'The message test.' }),
          header: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The message header.' }),
          ),
          timeoutMs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ).annotate({
              description:
                'The message timeout. If omitted the user will have to confirm viewing the message.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String.annotate({ description: 'The session id.' }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playCommand: PlayCommandSchema,
          itemIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ).annotate({ description: 'The ids of the items to play, comma delimited.' }),
          startPositionTicks: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ).annotate({ description: 'The starting position of the first item.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          command: PlaystateCommandSchema,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seekPositionTicks: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ).annotate({ description: 'The optional position ticks.' }),
          ),
          controllingUserId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The optional controlling user id.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String.annotate({ description: 'The session Id.' }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemType: Schema.String.annotate({ description: 'The type of item to browse to.' }),
          itemId: Schema.String.annotate({ description: 'The Id of the item.' }),
          itemName: Schema.String.annotate({ description: 'The name of the item.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
