import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const tagsHandler = new Hono()
  .get(
    '/tags/:word',
    tbValidator('param', Type.Object({ word: Type.String({ examples: ['awesome'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:word/videos',
    tbValidator('param', Type.Object({ word: Type.String({ examples: ['awesome'] }) })),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        sort: Type.Optional(
          Type.Union([
            Type.Literal('created_time'),
            Type.Literal('duration'),
            Type.Literal('name'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
