import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConceptSchema } from '../components'

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                copyright: z.string().exactOptional(),
                num_results: z.int().exactOptional(),
                results: z.array(ConceptSchema).exactOptional(),
                status: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'An array of Concepts',
      },
    },
  }),
  validator(
    'param',
    z.object({
      'concept-type': z.enum(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
      'specific-concept': z.string(),
    }),
  ),
  validator(
    'query',
    z.object({
      fields: z
        .enum([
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
        ])
        .exactOptional(),
      query: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
