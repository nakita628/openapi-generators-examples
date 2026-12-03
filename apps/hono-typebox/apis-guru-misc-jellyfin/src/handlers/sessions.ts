import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities/Full',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.Union([Type.String({ description: 'The session id.' }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', ClientCapabilitiesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Logout', (c) => { throw new Error('Not implemented') })
  .post('/Sessions/Playing', tbValidator('json', PlaybackStartInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Playing/Ping',
    tbValidator(
      'query',
      Type.Object({
        playSessionId: Type.Optional(
          Type.Union([Type.String({ description: 'Playback session id.' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Playing/Progress', tbValidator('json', PlaybackProgressInfoSchema), (c) => { throw new Error('Not implemented') })
  .post('/Sessions/Playing/Stopped', tbValidator('json', PlaybackStopInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    tbValidator(
      'query',
      Type.Object({
        sessionId: Type.Optional(
          Type.Union([Type.String({ description: 'The session id.' }), Type.Null()]),
        ),
        itemId: Type.String({ description: 'The item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String({ description: 'The session id.' }) }),
    ),
    tbValidator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({ description: 'The session id.' }),
        command: GeneralCommandTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String({ description: 'The session id.' }) }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String({ description: 'The session id.' }) }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing/:command',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({ description: 'The session id.' }),
        command: PlaystateCommandSchema,
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({ description: 'The session id.' }),
        command: GeneralCommandTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({ description: 'The session id.' }),
        userId: Type.String({ format: 'uuid', description: 'The user id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({ description: 'The session id.' }),
        userId: Type.String({ format: 'uuid', description: 'The user id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String({ description: 'The session Id.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        itemType: Type.String({ description: 'The type of item to browse to.' }),
        itemId: Type.String({ description: 'The Id of the item.' }),
        itemName: Type.String({ description: 'The name of the item.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
