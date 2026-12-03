import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { RegionsSchema } from '../components'

export const regionsHandler = new Hono().get(
  '/regions/:source_language',
  describeRoute({
    description:
      'Returns a list of the available [regions](documentation/glossary?term=regions) for a given monolingual language dataset.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(RegionsSchema) } },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown source_language.' },
    },
    summary: 'Lists available regions in a monolingual dataset',
    tags: ['Utility'],
  }),
  validator('param', type({ source_language: "'en'" })),
  validator('header', type({ app_id: 'string', app_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
