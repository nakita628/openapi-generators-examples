import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  tbValidator(
    'query',
    Type.Object({
      query: Type.String(),
      offset: Type.Optional(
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
      fields: Type.Optional(
        Type.Union([
          Type.Literal('all'),
          Type.Literal('pages'),
          Type.Literal('ticker_symbol'),
          Type.Literal('links'),
          Type.Literal('taxonomy'),
          Type.Literal('combinations'),
          Type.Literal('geocodes'),
          Type.Literal('article_list'),
          Type.Literal('scope_notes'),
          Type.Literal('search_api_query'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
