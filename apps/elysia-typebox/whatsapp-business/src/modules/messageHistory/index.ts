import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  MessageDeliveryStatusEventSchema,
  MessageHistoryResponseSchema,
  PaginationInfoSchema,
  WebhookUpdateStateSchema,
  WhatsAppMessageDeliveryStatusSchema,
  WhatsAppMessageHistorySchema,
} from '../../components/schemas'
import { MessageHistoryModel } from './model'

export const messageHistory = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    MessageDeliveryStatusEvent: MessageDeliveryStatusEventSchema,
    MessageHistoryResponse: MessageHistoryResponseSchema,
    PaginationInfo: PaginationInfoSchema,
    WebhookUpdateState: WebhookUpdateStateSchema,
    WhatsAppMessageDeliveryStatus: WhatsAppMessageDeliveryStatusSchema,
    WhatsAppMessageHistory: WhatsAppMessageHistorySchema,
  })
  .get('/:Version/:Phone-Number-ID/message_history', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MessageHistoryModel.getMessageHistoryParams,
    query: MessageHistoryModel.getMessageHistoryQuery,
    headers: MessageHistoryModel.getMessageHistoryHeaders,
    response: {
      200: 'MessageHistoryResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Message History'],
      summary: 'Get WhatsApp Business Account Message History',
      description:
        'Retrieve paginated message history for a WhatsApp Business Account phone number,\nincluding delivery status events, timestamps, and webhook update information.\n\n\n**Use Cases:**\n- Track message delivery status and events\n- Monitor webhook delivery and update states\n- Retrieve historical message delivery information\n- Debug message delivery issues and webhook failures\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMessage history data can be cached for moderate periods, but delivery status events\nmay change frequently. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the `after` and `before` cursors\nfrom the response to navigate through results.\n',
      operationId: 'getMessageHistory',
      security: [{ bearerAuth: [] }],
    },
  })
