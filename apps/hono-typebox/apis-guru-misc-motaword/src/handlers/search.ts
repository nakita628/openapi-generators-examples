import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const searchHandler = new Hono()
  .get(
    '/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        'include[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('projects'),
              Type.Literal('documents'),
              Type.Literal('strings'),
            ]),
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
  .post('/search/documents/reindex', (c) => { throw new Error('Not implemented') })
  .get(
    '/search/documents/reindex/status',
    tbValidator('query', Type.Object({ async_request_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
