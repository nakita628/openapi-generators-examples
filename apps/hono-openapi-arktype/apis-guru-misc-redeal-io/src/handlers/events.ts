import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EventRecordSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'By passing in the company, site or deal Id a set of user interaction event records is returned. For pagination of a large result set use queryexecutionid and nexttoken instead.\n',
    operationId: 'getEvents',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(EventRecordSchema).array()) } },
        description: 'analytics results matching criteria',
      },
      '400': { description: 'bad input parameter' },
    },
    summary: 'get events for analytics',
    tags: ['developers'],
  }),
  validator(
    'query',
    type({
      'company?': 'string',
      'site?': 'string',
      'deal?': 'string',
      'type?': "'all' | 'clicks' | 'contacts'",
      'nexttoken?': 'string',
      'queryexecutionid?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
