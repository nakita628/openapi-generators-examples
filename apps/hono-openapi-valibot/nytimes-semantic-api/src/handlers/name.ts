import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConceptSchema } from '../components'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  copyright: v.string(),
                  num_results: v.pipe(v.number(), v.integer()),
                  results: v.array(ConceptSchema),
                  status: v.string(),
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
    v.object({
      'concept-type': v.picklist(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
      'specific-concept': v.string(),
    }),
  ),
  validator(
    'query',
    v.object({
      fields: v.optional(
        v.picklist([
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
      query: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
