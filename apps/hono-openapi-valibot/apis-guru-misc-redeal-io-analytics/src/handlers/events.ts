import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EventRecordSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'By passing in the company, site or deal Id a set of user interaction event records is returned. For pagination of a large result set use queryexecutionid and nexttoken instead.\n',
    operationId: 'getEvents',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(EventRecordSchema)) } },
        description: 'analytics results matching criteria',
      },
      '400': { description: 'bad input parameter' },
    },
    summary: 'get events for analytics',
    tags: ['developers'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        company: v.string(),
        site: v.string(),
        deal: v.string(),
        type: v.picklist(['all', 'clicks', 'contacts']),
        nexttoken: v.string(),
        queryexecutionid: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
