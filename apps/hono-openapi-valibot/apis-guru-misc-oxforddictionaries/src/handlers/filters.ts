import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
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
    validator(
      'param',
      v.object({ endpoint: v.picklist(['entries', 'inflections', 'translations']) }),
    ),
    validator(
      'header',
      v.object({
        app_id: v.optional(v.string(), '5037d509'),
        app_key: v.optional(v.string(), '4dc1aebaa63721f0f8e79a55e2514bc7'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
