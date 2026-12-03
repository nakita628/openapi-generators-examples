import { Elysia } from 'elysia'
import {
  ActivityListSchema,
  ActivityTypeSchema,
  ActorTypeSchema,
  GraphAPIErrorSchema,
  PaginationCursorsSchema,
  PagingSchema,
  WhatsAppBusinessAccountActivitySchema,
} from '../../components/schemas'
import { ActivitiesModel } from './model'

export const activities = new Elysia()
  .model({
    ActivityList: ActivityListSchema,
    ActivityType: ActivityTypeSchema,
    ActorType: ActorTypeSchema,
    GraphAPIError: GraphAPIErrorSchema,
    PaginationCursors: PaginationCursorsSchema,
    Paging: PagingSchema,
    WhatsAppBusinessAccountActivity: WhatsAppBusinessAccountActivitySchema,
  })
  .get('/:Version/:WABA-ID/activities', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ActivitiesModel.getWhatsAppBusinessAccountActivitiesParams,
    query: ActivitiesModel.getWhatsAppBusinessAccountActivitiesQuery,
    headers: ActivitiesModel.getWhatsAppBusinessAccountActivitiesHeaders,
    response: {
      200: 'ActivityList',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['WhatsApp Business Account Activities'],
      summary: 'Get WhatsApp Business Account Activities',
      description:
        'Retrieve activity logs and audit trails for a WhatsApp Business Account.\nThis endpoint returns a chronological list of activities performed on the account,\nincluding administrative actions, configuration changes, and operational events.\n\n**Use Cases:**\n- Monitor account configuration changes and administrative actions\n- Generate compliance and audit reports for regulatory requirements\n- Track user activities and permission modifications\n- Investigate security incidents and unauthorized access attempts\n- Monitor API usage patterns and operational events\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nActivity data can be cached for short periods, but recent activities may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessAccountActivities',
      security: [{ bearerAuth: [] }],
    },
  })
