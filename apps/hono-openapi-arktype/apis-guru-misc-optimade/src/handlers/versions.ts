import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const versionsHandler = new Hono().get(
  '/versions',
  describeRoute({
    description: 'Respond with the text/csv representation for the served versions.',
    operationId: 'get_versions_versions_get',
    responses: {
      '200': {
        content: { 'text/csv; header=present': { schema: resolver(type('string')) } },
        description: 'Successful Response',
      },
    },
    summary: 'Get Versions',
    tags: ['Versions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
