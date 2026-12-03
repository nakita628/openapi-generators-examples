import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const videosHandler = new Hono()
  .post(
    '/videos/clips',
    tbValidator(
      'query',
      Type.Object({
        editor_id: Type.String(),
        broadcaster_id: Type.String(),
        vod_id: Type.String(),
        vod_offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
        title: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        user_id: Type.Optional(Type.String()),
        game_id: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        period: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('day'),
            Type.Literal('month'),
            Type.Literal('week'),
          ]),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('time'), Type.Literal('trending'), Type.Literal('views')]),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('archive'),
            Type.Literal('highlight'),
            Type.Literal('upload'),
          ]),
        ),
        first: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos',
    tbValidator('query', Type.Object({ id: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
