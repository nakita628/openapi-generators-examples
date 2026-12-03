import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConceptRelationSchema } from '../components'

export const searchJsonHandler = new Hono().get(
  '/search.json',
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
                  results: v.array(ConceptRelationSchema),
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
    'query',
    v.object({
      query: v.string(),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
