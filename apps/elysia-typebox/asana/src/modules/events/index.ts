import { Elysia } from 'elysia'
import {
  AsanaNamedResourceSchema,
  ErrorSchema,
  ErrorResponseSchema,
  EventResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    AsanaNamedResource: AsanaNamedResourceSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    EventResponse: EventResponseSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.getEventsQuery,
    response: {
      200: EventsModel.getEventsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      412: EventsModel.getEventsResponse412,
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Events'],
      summary: 'Get events on a resource',
      description:
        'Returns the full record for all events that have occurred since the sync\ntoken was created.\n\nA `GET` request to the endpoint `/[path_to_resource]/events` can be made in\nlieu of including the resource ID in the data for the request.\n\nAsana limits a single sync token to 100 events. If more than 100 events exist\nfor a given resource, `has_more: true` will be returned in the response, indicating\nthat there are more events to pull.\n\n*Note: The resource returned will be the resource that triggered the\nevent. This may be different from the one that the events were requested\nfor. For example, a subscription to a project will contain events for\ntasks contained within the project.*',
      operationId: 'getEvents',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
