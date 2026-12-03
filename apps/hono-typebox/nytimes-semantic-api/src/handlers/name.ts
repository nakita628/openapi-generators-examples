import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  tbValidator(
    'param',
    Type.Object({
      'concept-type': Type.Union([
        Type.Literal('nytd_geo'),
        Type.Literal('nytd_per'),
        Type.Literal('nytd_org'),
        Type.Literal('nytd_des'),
      ]),
      'specific-concept': Type.String(),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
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
      query: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
