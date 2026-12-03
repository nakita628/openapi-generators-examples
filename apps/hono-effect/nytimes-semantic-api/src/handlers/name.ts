import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'concept-type': Schema.Literals(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
        'specific-concept': Schema.String,
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        fields: Schema.optionalKey(
          Schema.Literals([
            'all',
            'pages',
            'ticker_symbol',
            'links',
            'taxonomy',
            'combinations',
            'geocodes',
            'article_list',
            'scope_notes',
            'search_api_query',
          ]),
        ),
        query: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
