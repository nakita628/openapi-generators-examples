import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ConceptSchema } from '../components'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  copyright: Schema.optionalKey(Schema.String),
                  num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  results: Schema.optionalKey(Schema.Array(ConceptSchema)),
                  status: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'An array of Concepts',
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'concept-type': Schema.Literals(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
        'specific-concept': Schema.String,
      }),
    ),
  ),
  validator(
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
