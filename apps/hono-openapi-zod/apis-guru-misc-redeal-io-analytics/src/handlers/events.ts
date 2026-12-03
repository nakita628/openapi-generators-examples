import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EventRecordSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'By passing in the company, site or deal Id a set of user interaction event records is returned. For pagination of a large result set use queryexecutionid and nexttoken instead.\n',
    operationId: 'getEvents',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(EventRecordSchema)) } },
        description: 'analytics results matching criteria',
      },
      '400': { description: 'bad input parameter' },
    },
    summary: 'get events for analytics',
    tags: ['developers'],
  }),
  validator(
    'query',
    z.object({
      company: z.string().exactOptional(),
      site: z.string().exactOptional(),
      deal: z.string().exactOptional(),
      type: z.enum(['all', 'clicks', 'contacts']).exactOptional(),
      nexttoken: z.string().exactOptional(),
      queryexecutionid: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
