import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EventSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  describeRoute({
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
    responses: {
      '400': { description: 'Bad Request - Required parameters are missing, malformed or invalid' },
      '404': { description: 'Not Found - The event was not found' },
      default: { content: { '*/*': { schema: resolver(EventSchema) } }, description: 'OK' },
    },
    summary: 'Returns an event',
    tags: ['events : Find events'],
  }),
  validator('param', type({ eventId: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
