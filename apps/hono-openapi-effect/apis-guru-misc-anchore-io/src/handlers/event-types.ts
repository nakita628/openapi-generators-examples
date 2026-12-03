import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { EventTypesListSchema } from '../components'

export const eventTypesHandler = new Hono().get(
  '/event_types',
  describeRoute({
    description: 'Returns list of event types in the category hierarchy',
    operationId: 'list_event_types',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventTypesListSchema)) },
        },
        description: 'List of event types',
      },
    },
    summary: 'List Event Types',
    tags: ['Events'],
  }),
  (c) => { throw new Error('Not implemented') },
)
