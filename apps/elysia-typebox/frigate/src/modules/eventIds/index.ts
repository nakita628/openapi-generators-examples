import { Elysia } from 'elysia'
import {
  EventResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { EventIdsModel } from './model'

export const eventIds = new Elysia()
  .model({
    EventResponse: EventResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/event_ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventIdsModel.event_ids_event_ids_getQuery,
    response: { 200: EventIdsModel.event_ids_event_ids_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Get events by ids',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets events by a list of ids.\n    Returns a list of events.',
      operationId: 'event_ids_event_ids_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
