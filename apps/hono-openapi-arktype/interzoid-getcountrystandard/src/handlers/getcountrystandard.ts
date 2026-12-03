import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getcountrystandardHandler = new Hono().get(
  '/getcountrystandard',
  describeRoute({
    description:
      'Gets a pre-selected country name standard for various permutations of a given country name.',
    operationId: 'getcountrystandard',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'Code?': 'string', 'CountryStandard?': 'string', 'Credits?': 'string' }),
            ),
          },
        },
        description: 'Standardized country name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets country name standard',
    tags: ['Country Name Standardization'],
  }),
  validator('query', type({ license: 'string', country: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
