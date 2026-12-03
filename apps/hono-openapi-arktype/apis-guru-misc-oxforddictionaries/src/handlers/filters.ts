import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FiltersSchema } from '../components'

export const filtersHandler = new Hono()
  .get(
    '/filters',
    describeRoute({
      description: 'Returns a list of all the valid filters to construct API calls.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FiltersSchema) } },
          description: 'Successful response.',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available filters',
      tags: ['Utility'],
    }),
    validator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/filters/:endpoint',
    describeRoute({
      description:
        'Returns a list of all the valid filters for a given endpoint to construct API calls.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FiltersSchema) } },
          description: 'Successful response.',
        },
        '404': { description: 'Unknown endpoint.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available filters for specific endpoint',
      tags: ['Utility'],
    }),
    validator('param', type({ endpoint: "'entries' | 'inflections' | 'translations'" })),
    validator('header', type({ app_id: 'string', app_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
