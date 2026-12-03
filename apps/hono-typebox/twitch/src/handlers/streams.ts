import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateStreamMarkerBodySchema } from '../components'

export const streamsHandler = new Hono()
  .get(
    '/streams/key',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.Optional(Type.Array(Type.String())),
        user_login: Type.Optional(Type.Array(Type.String())),
        game_id: Type.Optional(Type.Array(Type.String())),
        type: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('live')])),
        language: Type.Optional(Type.Array(Type.String())),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/followed',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.String(),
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
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/markers',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.Optional(Type.String()),
        video_id: Type.Optional(Type.String()),
        first: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/streams/markers', tbValidator('json', CreateStreamMarkerBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/streams/tags',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
