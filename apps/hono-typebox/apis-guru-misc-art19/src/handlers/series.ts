import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const seriesHandler = new Hono()
  .get(
    '/series',
    tbValidator(
      'query',
      Type.Object({
        'ids[]': Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true })),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ad_rep_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        network_id: Type.Optional(Type.String({ format: 'uuid' })),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('episode_released_at'),
              Type.Literal('sort_title'),
              Type.Literal('title'),
              Type.Literal('updated_at'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
