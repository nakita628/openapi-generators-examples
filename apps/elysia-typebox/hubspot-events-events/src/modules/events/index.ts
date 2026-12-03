import { Elysia, t } from 'elysia'
import {
  CollectionResponseExternalUnifiedEventSchema,
  ExternalUnifiedEventSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  VisibleExternalEventTypeNamesSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    CollectionResponseExternalUnifiedEvent: CollectionResponseExternalUnifiedEventSchema,
    ExternalUnifiedEvent: ExternalUnifiedEventSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    VisibleExternalEventTypeNames: VisibleExternalEventTypeNamesSchema,
  })
  .get('/events/event-occurrences/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.getEventsEventOccurrences202609EventsEventOccurrences202603Query,
    response: { 200: 'CollectionResponseExternalUnifiedEvent', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve events',
      description:
        'Retrieve event occurrences for a specified date in September 2026. This endpoint allows you to filter and sort events based on various criteria, such as event type, object type, and occurrence dates. It supports pagination and can return specific properties of events if requested.',
      operationId: 'get-/events/event-occurrences/2026-09_/events/event-occurrences/2026-03',
      security: [{ oauth2: ['oauth'] }],
    },
  })
  .get('/events/event-occurrences/2026-09/event-types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VisibleExternalEventTypeNames', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve event types',
      description:
        'Retrieve a list of event type names. You may use these event types to query the API for event occurrences of a desired type.\n\nNote: the `get_types` method is only supported in the Python SDK version `12.0.0-beta.1` or later. ',
      operationId:
        'get-/events/event-occurrences/2026-09/event-types_/events/event-occurrences/2026-03/event-types',
      security: [{ oauth2: ['oauth'] }],
    },
  })
