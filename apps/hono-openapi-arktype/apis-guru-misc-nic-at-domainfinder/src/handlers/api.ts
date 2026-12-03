import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const apiHandler = new Hono().get(
  '/api/v1/suggest',
  describeRoute({
    description:
      'Provides a list of available .at domain names related to the given input term or domain',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({ '?': 'string[]' })) } },
        description: 'List of domain suggestions',
      },
    },
    summary: 'Get .at domain name suggestions',
  }),
  validator('query', type({ term: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
