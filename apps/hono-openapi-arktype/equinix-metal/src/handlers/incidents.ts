import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema } from '../components'

export const incidentsHandler = new Hono().get(
  '/incidents',
  describeRoute({
    description: 'Retrieve the number of incidents.',
    operationId: 'findIncidents',
    responses: {
      '200': { description: 'ok' },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve the number of incidents',
    tags: ['Incidents'],
  }),
  validator(
    'query',
    type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
