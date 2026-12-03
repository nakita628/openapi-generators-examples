import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const listsHandler = new Hono()
  .get(
    '/lists/best-sellers/history.json',
    tbValidator(
      'query',
      Type.Object({
        'age-group': Type.Optional(Type.String()),
        author: Type.Optional(Type.String()),
        contributor: Type.Optional(Type.String()),
        isbn: Type.Optional(Type.String()),
        price: Type.Optional(Type.String()),
        publisher: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/names.:format',
    tbValidator(
      'param',
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]) }),
    ),
    tbValidator('query', Type.Object({ 'api-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/overview.:format',
    tbValidator(
      'param',
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        published_date: Type.Optional(Type.String()),
        'api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:date/:list.json',
    tbValidator('param', Type.Object({ date: Type.String(), list: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        isbn: Type.Optional(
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
        'list-name': Type.Optional(Type.String()),
        'published-date': Type.Optional(Type.String({ format: 'date-time' })),
        'bestsellers-date': Type.Optional(Type.String()),
        'weeks-on-list': Type.Optional(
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
        rank: Type.Optional(Type.String()),
        'rank-last-week': Type.Optional(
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 20) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 20),
                      Math.abs(remainder + 20),
                    ) < 1e-10)(number % 20))(Number(value)),
              () => 'must be multiple of 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'sort-order': Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
