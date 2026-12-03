import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const clipsHandler = new Hono()
  .get(
    '/clips',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.Optional(Type.String()),
        game_id: Type.Optional(Type.String()),
        id: Type.Optional(Type.Array(Type.String())),
        started_at: Type.Optional(Type.String({ format: 'date-time' })),
        ended_at: Type.Optional(Type.String({ format: 'date-time' })),
        first: Type.Optional(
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
        before: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        is_featured: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/clips',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        title: Type.Optional(Type.String()),
        duration: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clips/downloads',
    tbValidator(
      'query',
      Type.Object({
        editor_id: Type.String(),
        broadcaster_id: Type.String(),
        clip_id: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
