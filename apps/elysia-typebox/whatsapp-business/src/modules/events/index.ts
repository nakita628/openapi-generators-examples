import { Elysia } from 'elysia'
import {
  ApplicationNodeSchema,
  GraphAPIErrorSchema,
  MessageHistoryEventsResponseSchema,
  PaginationInfoSchema,
  WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
  WhatsAppMessageDeliveryStatusSchema,
  WhatsAppMessageHistoryEventsEdgeSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    ApplicationNode: ApplicationNodeSchema,
    GraphAPIError: GraphAPIErrorSchema,
    MessageHistoryEventsResponse: MessageHistoryEventsResponseSchema,
    PaginationInfo: PaginationInfoSchema,
    WhatsAppBusinessMessageDeliveryStatusOccurrence:
      WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
    WhatsAppMessageDeliveryStatus: WhatsAppMessageDeliveryStatusSchema,
    WhatsAppMessageHistoryEventsEdge: WhatsAppMessageHistoryEventsEdgeSchema,
  })
  .get('/:Version/:Message-History-ID/events', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getMessageHistoryEventsParams,
    query: EventsModel.getMessageHistoryEventsQuery,
    headers: EventsModel.getMessageHistoryEventsHeaders,
    response: {
      200: 'MessageHistoryEventsResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Message History Events'],
      summary: 'Get WhatsApp Message History Events',
      description:
        'Retrieve paginated message delivery status events for a specific message history entry,\nincluding delivery status occurrences, timestamps, and application information.\n\n\n**Use Cases:**\n- Track detailed message delivery status events and transitions\n- Monitor delivery status occurrence timestamps\n- Retrieve application information for delivery events\n- Debug message delivery issues and status changes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMessage history events can be cached for short periods, but delivery status events\nmay change frequently. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the `after` and `before` cursors\nfrom the response to navigate through results.\n',
      operationId: 'getMessageHistoryEvents',
      security: [{ bearerAuth: [] }],
    },
  })
