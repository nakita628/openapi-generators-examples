import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const atozHandler = new Hono().get(
  '/atoz/:letter/programmes',
  tbValidator('param', Type.Object({ letter: Type.String({ pattern: '[a-z](0-9)' }) })),
  tbValidator(
    'query',
    Type.Object({
      rights: Type.Optional(
        Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
          default: 'web',
        }),
      ),
      page: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      per_page: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      initial_child_count: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 4,
            () => 'must be <= 4',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      sort: Type.Literal('title'),
      sort_direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
      availability: Type.Optional(
        Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
