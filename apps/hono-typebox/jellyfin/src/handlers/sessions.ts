import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/Sessions/Playing', tbValidator('json', PlaybackStartInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Playing/Ping',
    tbValidator('query', Type.Object({ playSessionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Playing/Progress', tbValidator('json', PlaybackProgressInfoSchema), (c) => { throw new Error('Not implemented') })
  .post('/Sessions/Playing/Stopped', tbValidator('json', PlaybackStopInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/Sessions',
    tbValidator(
      'query',
      Type.Object({
        controllableByUserId: Type.Optional(Type.String({ format: 'uuid' })),
        deviceId: Type.Optional(Type.String()),
        activeWithinSeconds: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    tbValidator('json', GeneralCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String(), command: GeneralCommandTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    tbValidator('json', MessageCommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        playCommand: PlayCommandSchema,
        itemIds: Type.Array(Type.String({ format: 'uuid' })),
        startPositionTicks: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mediaSourceId: Type.Optional(Type.String()),
        audioStreamIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        subtitleStreamIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing/:command',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String(), command: PlaystateCommandSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        seekPositionTicks: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        controllingUserId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String(), command: GeneralCommandTypeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String(), userId: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String(), userId: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    tbValidator('param', Type.Object({ sessionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ itemType: BaseItemKindSchema, itemId: Type.String(), itemName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        playableMediaTypes: Type.Optional(Type.Array(MediaTypeSchema)),
        supportedCommands: Type.Optional(Type.Array(GeneralCommandTypeSchema)),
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
    tbValidator('query', Type.Object({ id: Type.Optional(Type.String()) })),
    tbValidator('json', ClientCapabilitiesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    tbValidator(
      'query',
      Type.Object({ sessionId: Type.Optional(Type.String()), itemId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
