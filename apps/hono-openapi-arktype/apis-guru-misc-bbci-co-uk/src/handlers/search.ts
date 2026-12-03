import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    description: 'Search',
    operationId: 'Search_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IblSchema) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Search',
    tags: ['Search'],
  }),
  validator(
    'query',
    type({
      q: 'string',
      lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
      rights: "'mobile' | 'tv' | 'web'",
      availability: "'all' | 'available'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
