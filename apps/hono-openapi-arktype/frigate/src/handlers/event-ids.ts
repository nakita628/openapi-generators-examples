import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EventResponseSchema, HTTPValidationErrorSchema } from '../components'

export const eventIdsHandler = new Hono().get(
  '/event_ids',
  describeRoute({
    tags: ['Events'],
    summary: 'Get events by ids',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nGets events by a list of ids.\n    Returns a list of events.',
    operationId: 'event_ids_event_ids_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(type(EventResponseSchema).array()) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
    security: [{ frigateUserAuth: [] }],
  }),
  validator('query', type({ ids: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
