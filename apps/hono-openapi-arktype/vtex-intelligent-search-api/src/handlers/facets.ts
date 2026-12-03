import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FacetsSchema } from '../components'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  describeRoute({
    description: 'Lists the possible facets for a given query',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FacetsSchema) } },
        description: 'List of facets for the given query.',
      },
    },
    summary: 'Get list of the possible facets for a given query',
    tags: ['Product List Page'],
  }),
  validator('param', type({ facets: 'string | null' })),
  validator(
    'query',
    type({
      'query?': 'string',
      'locale?': 'string | null',
      'hideUnavailableItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
